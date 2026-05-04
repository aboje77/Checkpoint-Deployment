import express from "express"
import path from "path"
import dotenv from "dotenv"
import connectDB from "./db/db"

dotenv.config()
const app = express()
const port = process.env.PORT || 3000

app.use(express.json())

connectDB()

const clientBuildPath = path.join(__dirname, "../../client/dist")
app.use(express.static(clientBuildPath))

app.get("*", (req, res) => {
  res.sendFile(path.join(clientBuildPath, "index.html"))
})

app.listen(port, () => {
  console.log(`Server is running on port ${port}`)
})