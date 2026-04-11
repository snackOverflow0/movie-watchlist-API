import {
  createMovieQuery,
  getAllMoviesQuery,
  getMovieByIdQuery,
  updateWatchedQuery,
  deleteMovieQuery
} from "../queries/movieQueries.js"

export const createMovie = async (req, res) => {
  try {
    const { title, genre, rating, notes } = req.body
    const movie = await createMovieQuery(title, genre, rating, notes)
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getMovies = async (req, res) => {
  try {
    const movie = await getAllMoviesQuery()
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const getMovieById = async (req, res) => {
  try {
    const movie = await getMovieByIdQuery(req.params.id)
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const updateWatched = async (req, res) => {
  try {
    const movie = await updateWatchedQuery(req.params.id, req.params.watched)
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteMovie = async (req, res) => {
  try {
    const movie = await deleteMovieQuery(req.params.id)
    res.json(movie)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
}