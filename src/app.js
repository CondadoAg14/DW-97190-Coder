import express from "express"
import swaggerUi from "swagger-ui-express"
import { specs } from "./docs/swagger.js"
import adoptionRouter from "./routes/adoption.router.js"

const app = express()

app.use(express.json())

app.use("/api/adoptions", adoptionRouter)

app.use(
  "/apidocs",
  swaggerUi.serve,
  swaggerUi.setup(specs)
)

export default app