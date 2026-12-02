function authorizeModification(req, res, next){
    const user = req.user;
    const params = req.params;

    if(user.role === "child" && params.userId != user.id)
        return res.status(403).json({ error: "Access denied" });
    next();
}

export { authorizeModification };