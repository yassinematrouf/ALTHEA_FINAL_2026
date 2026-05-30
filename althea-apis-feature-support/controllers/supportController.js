const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.submitContactForm = async (req, res) => {
    try {
        const { fullName, email, subject, message } = req.body;

        if (!email || !subject || !message) {
            return res.status(400).json({ message: "Tous les champs sont obligatoires." });
        }

        const name = (fullName && String(fullName).trim()) || "Visiteur";

        await prisma.contactMessage.create({
            data: { fullName: name, email, subject, message }
        });

        res.status(201).json({
            message: "Votre message a bien été envoyé. Notre équipe vous contactera sous peu."
        });
    } catch (error) {
        console.error("🚨 Erreur Formulaire :", error);
        res.status(500).json({ message: "Erreur serveur lors de l'envoi du message." });
    }
};

exports.startChatSession = async (req, res) => {
    try {
        const session = await prisma.chatSession.create({ data: {} });

        const welcomeMsg = await prisma.chatMessage.create({
            data: {
                sessionId: session.id,
                sender: "BOT",
                text: "Bonjour ! Je suis l'assistant d'Althea Systems. Comment puis-je vous aider ?"
            }
        });

        res.status(201).json({ sessionId: session.id, messages: [welcomeMsg] });
    } catch (error) {
        res.status(500).json({ message: "Erreur d'initialisation du chat." });
    }
};

exports.handleChatMessage = async (req, res) => {
    try {
        const { sessionId, text, userEmail } = req.body;

        if (!sessionId || !text) {
            return res.status(400).json({ message: "Session ID et texte requis." });
        }

        await prisma.chatMessage.create({
            data: { sessionId: parseInt(sessionId), sender: "USER", text }
        });

        if (userEmail) {
            await prisma.chatSession.update({
                where: { id: parseInt(sessionId) },
                data: { userEmail }
            });
        }

        // Réponses du bot : mots-clés simples, pas d'IA pour l'instant
        let botResponse = "Je ne suis pas sûr de comprendre. Voulez-vous parler à un agent du support ?";
        let statusUpdate = "BOT";
        const msgLower = text.toLowerCase();

        if (msgLower.includes("adresse")) {
            botResponse = "Pour modifier votre adresse, allez dans 'Mon Compte' > 'Mes Adresses'.";
        } else if (msgLower.includes("paiement") || msgLower.includes("carte")) {
            botResponse = "Nous acceptons les paiements sécurisés via Stripe (Visa, Mastercard).";
        } else if (msgLower.includes("commande") || msgLower.includes("suivi")) {
            botResponse = "Retrouvez le suivi de votre commande dans l'onglet 'Mes Commandes'.";
        } else if (msgLower.includes("humain") || msgLower.includes("agent") || msgLower.includes("support") || msgLower.includes("oui")) {
            botResponse = "D'accord, je vous transfère. L'équipe support a été notifiée et prendra le relais.";
            statusUpdate = "ESCALATED";
        }

        const botSavedMsg = await prisma.chatMessage.create({
            data: { sessionId: parseInt(sessionId), sender: "BOT", text: botResponse }
        });

        if (statusUpdate === "ESCALATED") {
            await prisma.chatSession.update({
                where: { id: parseInt(sessionId) },
                data: { status: "ESCALATED" }
            });
        }

        res.status(200).json({ reply: botSavedMsg, status: statusUpdate });

    } catch (error) {
        console.error("🚨 Erreur Chatbot :", error);
        res.status(500).json({ message: "Erreur de traitement du message." });
    }
};

exports.endChatSession = async (req, res) => {
    try {
        const { sessionId } = req.body || {};
        if (sessionId !== undefined && sessionId !== null && sessionId !== "") {
            const id = parseInt(sessionId, 10);
            if (!Number.isNaN(id)) {
                await prisma.chatSession.update({
                    where: { id },
                    data: { status: "ENDED" },
                });
            }
        }
        res.json({ success: true });
    } catch (error) {
        console.error("🚨 Erreur fin de session chat :", error);
        // On renvoie success même en erreur pour pas bloquer le front à la fermeture
        res.json({ success: true });
    }
};

exports.escalateChat = async (req, res) => {
    try {
        const { sessionId } = req.body || {};
        if (sessionId === undefined || sessionId === null || sessionId === "") {
            return res.status(400).json({ message: "Session ID requis." });
        }
        const id = parseInt(sessionId, 10);
        if (Number.isNaN(id)) {
            return res.status(400).json({ message: "Session ID invalide." });
        }

        await prisma.chatSession.update({
            where: { id },
            data: { status: "ESCALATED" },
        });

        const notice =
            "Votre demande a été transmise à un agent humain. Vous serez recontacté sous peu.";
        await prisma.chatMessage.create({
            data: { sessionId: id, sender: "BOT", text: notice },
        });

        res.json({ message: notice });
    } catch (error) {
        console.error("🚨 Erreur escalade chat :", error);
        res.status(500).json({ message: "Impossible d'enregistrer l'escalade." });
    }
};
