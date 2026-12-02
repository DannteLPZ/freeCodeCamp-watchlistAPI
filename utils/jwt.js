import jwt from "jsonwebtoken";

function signToken(payload){
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1d" });
}

function verifyToken(token){
    try{
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        if(payload === null)
            throw new Error();
        else
            return payload;
    }
    catch (err){
        return null;
    }
}

export { verifyToken, signToken };