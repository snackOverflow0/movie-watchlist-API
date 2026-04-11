import { pool } from "../db/index.js"

export const createMovieQuery = async (title, genre, rating, notes) => {
  const result = await pool.query(
    `INSERT INTO movies (title, genre, rating, notes)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [title, genre, rating, notes]
  )
  return result.rows[0]
}

export const getAllMoviesQuery = async () => {
  const result = await pool.query(
    "SELECT * FROM movies ORDER BY id DESC"
  )
  return result.rows
}

export const getMovieByIdQuery = async (id) => {
  const result = await pool.query(
    "SELECT * FROM movies WHERE id = $1",
    [id]
  )
  return result.rows[0]
}

export const updateWatchedQuery = async (id, watched) => {
  const result = await pool.query(
    "UPDATE movies SET watched = $1 WHERE id = $2 RETURNING *",
    [id, watched]
  )
  return result.rows[0]
}

export const deleteMovieQuery = async (id) => {
  const result = await pool.query(
    "DELETE FROM movies WHERE id = $1 RETURNING *",
    [id]
  )
  return result.rows[0]
}