import express from "express";
import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";
import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

router.get("/:userId", authenticate, (req, res) => {
    const userId = Number(req.params.userId);
    const userWatchlist = getWatchlist(userId);

    res.status(200).json({movies: userWatchlist});
});

router.post("/:userId/movies", authenticate, authorizeModification, (req, res) => {
    const userIdParam = Number(req.params.userId);
    const movieData = req.body;

    addMovie(userIdParam, movieData);
    res.status(201).json({ message: "Movie added" });
});


router.put("/:userId/movies/:movieId", authenticate, authorizeModification, (req, res) => {
    const userIdParam = Number(req.params.userId);
    const movieIdParam = Number(req.params.movieId);
    const movieData = req.body;

    updateMovie(userIdParam, movieIdParam, movieData);
    res.status(200).json({ message: "Watchlist updated" });
});

router.delete("/:userId/movies/:movieId", authenticate, authorizeModification, (req, res) => {
    const userIdParam = Number(req.params.userId);
    const movieIdParam = Number(req.params.movieId);

    deleteMovie(userIdParam, movieIdParam);
    res.status(200).json({ message: "Movie deleted" });
});

export default router;