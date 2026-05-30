const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
const bcrypt = require('bcrypt');

exports.updateProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { fullName, email, currentPassword, newPassword } = req.body;

        const user = await prisma.user.findUnique({ where: { id: userId } });
        if (!user) return res.status(404).json({ message: "Utilisateur non trouvé." });

        let updatedData = {};

        if (fullName) updatedData.fullName = fullName;

        if (email && email !== user.email) {
            const emailExists = await prisma.user.findUnique({ where: { email } });
            if (emailExists) return res.status(400).json({ message: "Cet e-mail est déjà utilisé." });

            updatedData.email = email;
            updatedData.isEmailConfirmed = false;

            console.log(`📧 E-mail de confirmation envoyé à : ${email}`);
        }

        if (newPassword) {
            if (!currentPassword) {
                return res.status(400).json({ message: "L'ancien mot de passe est requis pour en créer un nouveau." });
            }

            const isPasswordValid = await bcrypt.compare(currentPassword, user.passwordHash);
            if (!isPasswordValid) {
                return res.status(401).json({ message: "Ancien mot de passe incorrect." });
            }

            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
            if (!passwordRegex.test(newPassword)) {
                return res.status(400).json({ message: "Le nouveau mot de passe ne respecte pas les critères de sécurité." });
            }

            updatedData.passwordHash = await bcrypt.hash(newPassword, 10);
        }

        if (Object.keys(updatedData).length === 0) {
            return res.status(400).json({ message: "Aucune modification fournie." });
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: updatedData,
            select: {
                id: true,
                fullName: true,
                email: true,
                isEmailConfirmed: true,
                role: true,
            }
        });

        res.status(200).json({ message: "Profil mis à jour !", user: updatedUser });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Erreur lors de la mise à jour." });
    }
};

exports.addAddress = async (req, res) => {
    try {
        const userId = req.user.userId;
        const street = req.body.street || req.body.address1;
        const { firstName, lastName, city, zipCode, country, phone } = req.body;

        if (!firstName || !lastName || !street || !city || !zipCode || !country || !phone) {
            return res.status(400).json({
                message:
                    "Champs obligatoires manquants (prénom, nom, rue, ville, code postal, pays, téléphone).",
            });
        }

        const newAddress = await prisma.address.create({
            data: {
                firstName,
                lastName,
                street: String(street).trim(),
                city,
                zipCode,
                country,
                phone: String(phone).trim(),
                userId,
            },
        });

        res.status(201).json({ message: "Adresse ajoutée !", address: newAddress });
    } catch (error) {
        res.status(500).json({ message: "Erreur lors de l'ajout de l'adresse." });
    }
};
