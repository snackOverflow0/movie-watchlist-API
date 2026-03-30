import express from "express"

import movieRoutes from "../src/routes/movie.routes.js"
import errorHandler from "../src/middlewares/error.middleware.js"

const app = express()

app.use(express.json())

app.use("/api/movies", movieRoutes)

app.use(errorHandler)

export default app