const prisma = require('../config/prisma');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

const MSG_PASSWORD_WEAK =
    "Le mot de passe doit contenir au moins 8 caractères, dont une majuscule, une minuscule, un chiffre et un caractère spécial.";

const MSG_INSCRIPTION_REUSSIE =
    "Inscription réussie ! Veuillez vérifier votre boîte e-mail pour confirmer votre compte.";

function isPasswordStrongEnough(password) {
    if (typeof password !== 'string' || password.length < 8) return false;
    if (!/[a-z]/.test(password)) return false;
    if (!/[A-Z]/.test(password)) return false;
    if (!/\d/.test(password)) return false;
    if (!/[^A-Za-z0-9]/.test(password)) return false;
    return true;
}

function isFullNamePlausible(fullName) {
    const t = String(fullName || '').trim();
    if (t.length < 3) return false;
    const parts = t.split(/\s+/).filter(Boolean);
    if (parts.length < 2) return false;
    return true;
}

function frontendBaseUrl() {
    return (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/$/, '');
}

function confirmationEmailHtml({ fullName, confirmationUrl }) {
    const safeName = fullName || 'utilisateur';
    return `
        <div style="margin:0;padding:0;background:#f6f8fb;font-family:Arial,sans-serif;color:#1f2937;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;">
                <tr>
                    <td align="center">
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
                            <tr>
                                <td style="background:#111827;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:700;">
                                    Althea Systems
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:28px 24px;">
                                    <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111827;">Confirmez votre compte</h1>
                                    <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Bonjour ${safeName},</p>
                                    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">
                                        Merci pour votre inscription. Cliquez sur le bouton ci-dessous pour activer votre compte et finaliser votre accès.
                                    </p>
                                    <p style="margin:0 0 24px;">
                                        <a href="${confirmationUrl}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:8px;font-size:14px;font-weight:700;">
                                            Confirmer mon compte
                                        </a>
                                    </p>
                                    <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#6b7280;">
                                        Ce lien est valable pendant 24 heures.
                                    </p>
                                    <p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;word-break:break-all;">
                                        Si le bouton ne fonctionne pas, copiez-collez ce lien :<br />
                                        <a href="${confirmationUrl}" style="color:#2563eb;text-decoration:none;">${confirmationUrl}</a>
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:16px 24px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.5;color:#6b7280;">
                                    Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet e-mail.
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </div>
    `;
}

function resetPasswordEmailHtml({ fullName, resetUrl }) {
    const safeName = fullName || 'utilisateur';
    return `
        <div style="margin:0;padding:0;background:#f6f8fb;font-family:Arial,sans-serif;color:#1f2937;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:24px 12px;">
                <tr>
                    <td align="center">
                        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">
                            <tr>
                                <td style="background:#111827;color:#ffffff;padding:20px 24px;font-size:20px;font-weight:700;">
                                    Althea Systems
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:28px 24px;">
                                    <h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#111827;">Réinitialisation de mot de passe</h1>
                                    <p style="margin:0 0 14px;font-size:15px;line-height:1.6;">Bonjour ${safeName},</p>
                                    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;">
                                        Nous avons reçu une demande de réinitialisation de votre mot de passe. Cliquez sur le bouton ci-dessous pour en définir un nouveau.
                                    </p>
                                    <p style="margin:0 0 24px;">
                                        <a href="${resetUrl}" style="display:inline-block;background:#2563eb;color:#ffffff;text-decoration:none;padding:12px 18px;border-radius:8px;font-size:14px;font-weight:700;">
                                            Réinitialiser mon mot de passe
                                        </a>
                                    </p>
                                    <p style="margin:0 0 8px;font-size:13px;line-height:1.6;color:#6b7280;">
                                        Ce lien est valable pendant 1 heure.
                                    </p>
                                    <p style="margin:0;font-size:13px;line-height:1.6;color:#6b7280;word-break:break-all;">
                                        Si le bouton ne fonctionne pas, copiez-collez ce lien :<br />
                                        <a href="${resetUrl}" style="color:#2563eb;text-decoration:none;">${resetUrl}</a>
                                    </p>
                                </td>
                            </tr>
                            <tr>
                                <td style="padding:16px 24px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:12px;line-height:1.5;color:#6b7280;">
                                    Si vous n'êtes pas à l'origine de cette demande, ignorez cet e-mail. Votre mot de passe restera inchangé.
                                </td>
                            </tr>
                        </table>
                    </td>
                </tr>
            </table>
        </div>
    `;
}

async function sendEmailWithResend({ to, subject, html }) {
    if (!process.env.RESEND_API_KEY) {
        throw new Error('RESEND_API_KEY manquante dans l\'environnement du service auth-cart.');
    }

    const { data, error } = await resend.emails.send({
        from: process.env.RESEND_FROM || 'Althea Systems <onboarding@resend.dev>',
        to,
        subject,
        html,
    });

    if (error) {
        throw new Error(error.message || 'Erreur inconnue Resend.');
    }

    return data;
}

function publicUserPayload(user) {
    return {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
    };
}

exports.register = async (req, res) => {
    try {
        const { fullName, email, password } = req.body;

        const fullNameTrim = fullName != null ? String(fullName).trim() : '';
        const emailClean = email != null ? String(email).toLowerCase().trim() : '';
        const passwordRaw = password != null ? String(password) : '';

        if (!fullNameTrim || !emailClean || !passwordRaw.trim()) {
            return res.status(400).json({ message: "Tous les champs sont obligatoires." });
        }

        if (!isFullNamePlausible(fullNameTrim)) {
            return res.status(400).json({
                message: "Indiquez votre prénom et votre nom (deux mots minimum, ex. : Jean Dupont).",
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailClean)) {
            return res.status(400).json({ message: "Le format de l'adresse e-mail est invalide." });
        }

        if (!isPasswordStrongEnough(passwordRaw)) {
            return res.status(400).json({ message: MSG_PASSWORD_WEAK });
        }

        const existingUser = await prisma.user.findUnique({ where: { email: emailClean } });
        if (existingUser) return res.status(400).json({ message: "Cet email est déjà utilisé." });

        const passwordHash = await bcrypt.hash(passwordRaw, 10);

        const newUser = await prisma.user.create({
            data: { fullName: fullNameTrim, email: emailClean, passwordHash }
        });

        const validationToken = jwt.sign(
            { userId: newUser.id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        const confirmationPath = `${frontendBaseUrl()}/auth/confirm?token=${encodeURIComponent(validationToken)}`;

        try {
            const data = await sendEmailWithResend({
                to: emailClean,
                subject: "Confirmez votre compte Althea Systems",
                html: confirmationEmailHtml({
                    fullName: fullNameTrim,
                    confirmationUrl: confirmationPath,
                }),
            });

            console.log("Email envoyé", data);

        } catch (error) {
            console.error("Erreur envoi mail confirmation:", error);
            return res.status(500).json({ error: 'Échec de l\'envoi du mail de confirmation', details: error.message });
        }

        res.status(201).json({ message: MSG_INSCRIPTION_REUSSIE });
    } catch (error) {
        console.error("🚨 ERREUR INSCRIPTION :", error);
        res.status(500).json({ message: "Erreur serveur lors de l'inscription." });
    }
};

exports.confirmEmail = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token || typeof token !== 'string') {
            return res.status(400).json({ message: "Le jeton de confirmation est requis." });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
        if (!user) {
            return res.status(404).json({ message: "Aucun compte ne correspond à ce lien." });
        }

        if (user.isEmailConfirmed) {
            const sessionToken = jwt.sign(
                { userId: user.id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: '24h' }
            );
            return res.status(200).json({
                message: "Votre compte est déjà confirmé. Vous êtes connecté.",
                token: sessionToken,
                user: publicUserPayload(user),
            });
        }

        await prisma.user.update({
            where: { id: user.id },
            data: { isEmailConfirmed: true },
        });

        const sessionToken = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );

        res.status(200).json({
            message: "Votre compte est confirmé. Bienvenue sur Althea Systems !",
            token: sessionToken,
            user: publicUserPayload(user),
        });
    } catch (error) {
        console.error("🚨 ERREUR CONFIRMATION EMAIL :", error);
        res.status(400).json({ message: "Le lien de confirmation est invalide ou a expiré." });
    }
};

// anciens liens e-mail /api/auth/verify-email → redirection vers le front
exports.verifyEmail = async (req, res) => {
    try {
        const { token } = req.params;
        const to = `${frontendBaseUrl()}/auth/confirm?token=${encodeURIComponent(token)}`;
        return res.redirect(302, to);
    } catch (error) {
        console.error("🚨 ERREUR REDIRECT VERIFY :", error);
        res.status(400).send("<h1>❌ Lien invalide.</h1>");
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password, rememberMe } = req.body;
        const sessionId = req.headers['x-session-id'];

        if (!email || !password) {
            return res.status(400).json({ message: "Email et mot de passe requis." });
        }

        const emailClean = email.toLowerCase().trim();

        const user = await prisma.user.findUnique({ where: { email: emailClean } });
        if (!user) {
            return res.status(401).json({ message: "Identifiants incorrects." });
        }

        const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Mot de passe incorrect.",
                suggestion: "Avez-vous oublié votre mot de passe ?",
                resetLink: `${frontendBaseUrl()}/auth/forgot-password`
            });
        }

        if (!user.isEmailConfirmed) {
            return res.status(403).json({
                message: "Compte non confirmé. Vérifiez vos e-mails."
            });
        }

        // au login : on rattache panier, adresses et commandes de la session invité
        if (sessionId && sessionId !== "undefined" && sessionId !== "null") {
            try {
                await prisma.$transaction(async (tx) => {
                    await tx.address.updateMany({
                        where: { sessionId: sessionId },
                        data: { userId: user.id, sessionId: null }
                    });

                    await tx.order.updateMany({
                        where: { sessionId: sessionId },
                        data: { userId: user.id, sessionId: null }
                    });

                    const guestCart = await tx.cart.findUnique({
                        where: { sessionId: sessionId },
                        include: { items: true }
                    });

                    if (guestCart && guestCart.items.length > 0) {
                        let userCart = await tx.cart.findUnique({
                            where: { userId: user.id },
                            include: { items: true }
                        });

                        if (!userCart) {
                            await tx.cart.update({
                                where: { id: guestCart.id },
                                data: { userId: user.id, sessionId: null }
                            });
                        } else {
                            for (const guestItem of guestCart.items) {
                                const existingItem = userCart.items.find(i => i.productId === guestItem.productId);

                                if (existingItem) {
                                    await tx.cartItem.update({
                                        where: { id: existingItem.id },
                                        data: { quantity: existingItem.quantity + guestItem.quantity }
                                    });
                                    await tx.cartItem.delete({ where: { id: guestItem.id } });
                                } else {
                                    await tx.cartItem.update({
                                        where: { id: guestItem.id },
                                        data: { cartId: userCart.id }
                                    });
                                }
                            }
                            await tx.cart.delete({ where: { id: guestCart.id } });
                        }
                    }
                });
                console.log(`✅ Fusion réussie pour l'utilisateur ${user.id}`);
            } catch (mergeError) {
                console.error("⚠️ Erreur lors de la fusion sécurisée :", mergeError);
            }
        }

        const tokenExpiration = rememberMe ? '30d' : '24h';
        const token = jwt.sign(
            { userId: user.id, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: tokenExpiration }
        );

        res.status(200).json({
            message: "Connexion réussie ! Vos données ont été synchronisées.",
            token: token,
            user: publicUserPayload(user)
        });

    } catch (error) {
        console.error("🚨 ERREUR LOGIN :", error);
        res.status(500).json({ message: "Erreur serveur lors de la connexion." });
    }
};

exports.forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) return res.status(400).json({ message: "Email requis." });
        const emailClean = email.toLowerCase().trim();

        const user = await prisma.user.findUnique({ where: { email } });

        if (!user) {
            return res.status(404).json({
                message: "Ce compte n'existe pas. Veuillez vous inscrire ou contacter le support client à support@althea.com."
            });
        }

        const resetToken = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        const resetLink = `${frontendBaseUrl()}/auth/reset-password/${resetToken}`;

        await sendEmailWithResend({
            to: emailClean,
            subject: "Réinitialisation de votre mot de passe Althea Systems",
            html: resetPasswordEmailHtml({
                fullName: user.fullName,
                resetUrl: resetLink,
            }),
        });

        res.status(200).json({ message: "Un lien de réinitialisation a été envoyé à votre adresse e-mail." });

    } catch (error) {
        res.status(500).json({ message: "Erreur lors de la demande de réinitialisation." });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { token } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ message: "Le nouveau mot de passe est obligatoire." });
        }

        if (!isPasswordStrongEnough(password)) {
            return res.status(400).json({ message: MSG_PASSWORD_WEAK });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        await prisma.user.update({
            where: { id: decoded.userId },
            data: { passwordHash: passwordHash }
        });

        res.status(200).json({ message: "Votre mot de passe a été modifié avec succès. Vous pouvez maintenant vous connecter." });

    } catch (error) {
        console.error("Erreur Reset Password:", error.message);
        res.status(401).json({ message: "Le lien de réinitialisation est invalide ou a expiré." });
    }
};

exports.resendConfirmation = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "L'adresse e-mail est requise." });
        }

        const emailClean = email.toLowerCase().trim();

        const user = await prisma.user.findUnique({ where: { email: emailClean } });

        if (!user) {
            return res.status(404).json({ message: "Aucun compte n'est associé à cette adresse e-mail." });
        }

        if (user.isEmailConfirmed) {
            return res.status(400).json({ message: "Ce compte est déjà confirmé. Vous pouvez vous connecter." });
        }

        const validationToken = jwt.sign(
            { userId: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '24h' }
        );
        const confirmationPath = `${frontendBaseUrl()}/auth/confirm?token=${encodeURIComponent(validationToken)}`;

        console.log("\n=========================================");
        console.log("📧 RENVOI DU LIEN DE CONFIRMATION À :", user.email);
        console.log("Nouveau lien :", confirmationPath);
        console.log("=========================================\n");

        res.status(200).json({
            message: "Un nouveau lien de confirmation a été envoyé à votre adresse e-mail.",
        });

    } catch (error) {
        console.error("🚨 ERREUR RENVOI CONFIRMATION :", error);
        res.status(500).json({ message: "Erreur serveur lors du renvoi de l'e-mail." });
    }
};
