const app = require("./app")
const envConfig = require("./config/envConfig")

const PORT = envConfig.PORT

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})