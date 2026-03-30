import app from "./src/app.js"

const PORT = 1029

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost: ${PORT}`)
})