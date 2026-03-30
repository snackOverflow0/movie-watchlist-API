import entries from "../data/entry.js";
import { generateId } from "../utils/id.js";

export const getMovies = (req, res, next) => {
  res.json(entries)
}

export const getMovieById = (req, res, next) => {
  const movie = entries.find(m => m.id === req.params.id)

  if(!movie){
    return next(new Error("Movie not found"))
  }

  res.json(movie)
}

export const uploadMovie = (req, res, next) => {
  const { title, genre } = req.body

  if(!title){
    return next(new Error("Title is required"))
  }

  const newMovie = {
    id: generateId(),
    title,
    genre,
    date: new Date(),
  }

  entries.push(newMovie)
  res.status(201).json(newMovie)
}

export const updateMovie = (req, res, next) => {
  const movie = entries.find(m => m.id === req.params.id)

  if(!movie){
    return next(new Error("Movie not found"))
  }

  movie.title = req.body.title ?? movie.title
  movie.genre = req.body.genre ?? movie.genre

  res.json(movie)
}

export const deleteMovie = (req, res, next) => {
  const index = entries.findIndex(m => m.id === req.params.id)
  
  if(index === -1){
    return next(new Error("Movie not found"))
  }

  const deleted = entries.splice(index, 1)
  res.json(deleted, { message: "Movie deleted" })
}