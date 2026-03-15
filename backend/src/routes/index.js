const express = require("express")
const registerAllRoutes = require("./registerAllRoutes")

function loadAllRoutes() {
  const router = express.Router()
  registerAllRoutes(router)
  return router
}

module.exports = loadAllRoutes