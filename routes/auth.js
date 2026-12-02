import express from "express";
import bcrypt from "bcryptjs";
import { findByUsername } from "../utils/db.js";
import { signToken } from "../utils/jwt.js";

const router = express.Router();

router.post("/login", async (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if(!username || !password)
        return res.status(400).json({ message: "Username and password are required" });

    const user = findByUsername(username);

    if(!user)
        return res.status(401).json({ message: "Username not found" });

    const match = await bcrypt.compare(password, user.passwordHash);
    if(!match)
        return res.status(401).json({ message: "Invalid credentials" });
    else{
        const token = signToken({id: user.id, username: user.username, role: user.role})
        res.status(200).json({message: "", token: token});
    }
    
});

export default router;