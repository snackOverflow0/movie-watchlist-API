import express from "express"
import dotenv from "dotenv"
import movieRoutes from "./routes/movieRoutes.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())

app.use("/api/movies", movieRoutes)

app.listen(PORT, () => {
  console.log(`Server running on port 3000`)
})