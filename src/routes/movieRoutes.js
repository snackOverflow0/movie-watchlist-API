import express from "express"
import {
  createMovie,
  getMovies,
  getMovieById,
  updateWatched,
  deleteMovie
} from "../controllers/movieController.js"

const router = express.Router()

router.post("/", createMovie)
router.get("/", getMovies)
router.get("/:id", getMovieById)
router.put("/:id", updateWatched)
router.delete("/:id", deleteMovie)

export default router