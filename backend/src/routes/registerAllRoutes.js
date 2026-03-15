const generationRoutes = require("./generationRoutes")

function registerAllRoutes(router) {
  router.use("/generation", generationRoutes())
}

module.exports = registerAllRoutes