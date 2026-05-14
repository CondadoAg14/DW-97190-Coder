import swaggerJSDoc from "swagger-jsdoc"

const options = {

  definition: {

    openapi: "3.0.0",

    info: {
      title: "Backend Adoption API",
      version: "1.0.0",
      description: "API para gestión de adopciones"
    }

  },

  apis: ["src/routes/*.js"]

}

export const specs = swaggerJSDoc(options)