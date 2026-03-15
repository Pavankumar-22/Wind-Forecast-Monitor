const express = require("express")
const cors = require("cors")

const app = express()

const loadAllRoutes = require("./routes")


app.use(cors())
app.use(express.json())

app.use("/api", loadAllRoutes())

app.get("/", (req, res) => {
  res.json({ message: "Wind Forecast Monitor API running" })
})

module.exports = app