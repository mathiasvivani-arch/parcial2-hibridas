import jwt from "jsonwebtoken";

export function verificarToken(req, res, next) {
    const authorization = req.headers.authorization;

    if (!authorization) {
        return res.status(401).json({
            error: "No se proporcionó un token"
        });
    }

    const token = authorization.split(" ")[1];

    if (!token) {
        return res.status(401).json({
            error: "Formato de token inválido"
        });
    }

    try {
        const datos = jwt.verify(token, process.env.JWT_SECRET);

        req.usuario = datos;

        next();

    } catch (error) {
        return res.status(401).json({
            error: "Token inválido o expirado"
        });
    }
}
