const express = require("express");
const generationController = require("../controllers/generationController");

function generationRoutes() {
  const router = express.Router();

  router.get("/", generationController.getGenerationData);

  return router;
}

module.exports = generationRoutes;

