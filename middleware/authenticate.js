import { verifyToken } from "../utils/jwt.js";

function authenticate(req, res, next){
    const auth = req.headers.authorization;
    if(!auth || !auth.startsWith("Bearer "))
        return res.status(401).json({ error: "No token provided." });

    const token = auth.split(" ")[1];
    const payload = verifyToken(token);

    if(!payload)
        return res.status(401).json({ error: "Invalid or expired token." });

    req.user = payload;
    next();
}

export { authenticate };