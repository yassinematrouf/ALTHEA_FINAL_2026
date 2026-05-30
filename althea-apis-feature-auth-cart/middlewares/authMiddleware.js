const jwt = require('jsonwebtoken');
const prisma = require('../config/prisma');

module.exports = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Accès refusé. Vous devez être connecté." });
        }

        const token = authHeader.split(' ')[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await prisma.user.findUnique({
            where: { id: decoded.userId }
        });

        if (!user) {
            // compte supprimé depuis l'émission du token
            return res.status(401).json({ message: "Ce compte utilisateur n'existe plus." });
        }

        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: "Session expirée ou token invalide." });
    }
};
