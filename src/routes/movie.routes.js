import { Router } from "express"
import {
  getMovies,
  getMovieById,
  uploadMovie,
  updateMovie,
  deleteMovie
} from "../controllers/movie.controller.js"

const router = Router()

router.get("/", getMovies)
router.get("/:id", getMovieById)
router.post("/", uploadMovie)
router.put("/:id", updateMovie)
router.delete("/:id", deleteMovie)

export default router