import request from "supertest"

import mongoose from "mongoose"

import dotenv from "dotenv"

import app from "../src/app.js"

import User from "../src/models/user.js"
import Pet from "../src/models/pet.js"

dotenv.config()

beforeAll(async () => {

  await mongoose.connect(process.env.MONGO_URI)

}, 30000)

afterAll(async () => {

  await mongoose.connection.close()

})

describe("Adoption Router Functional Tests", () => {

  it("GET /api/adoptions debe obtener adopciones", async () => {

    const response = await request(app)
      .get("/api/adoptions")

    expect(response.statusCode).toBe(200)

    expect(Array.isArray(response.body.payload))
      .toBe(true)

  })

  it("POST /api/adoptions/:uid/:pid debe crear adopción", async () => {

    const user = await User.create({
      first_name: "Agustin",
      email: "agus@test.com"
    })

    const pet = await Pet.create({
      name: "Firulais"
    })

    const response = await request(app)
      .post(`/api/adoptions/${user._id}/${pet._id}`)

    expect(response.statusCode).toBe(201)

    expect(response.body.status)
      .toBe("success")

  })

  it("Debe fallar si mascota no existe", async () => {

    const user = await User.create({
      first_name: "Test",
      email: "test@test.com"
    })

    const fakePetId = new mongoose.Types.ObjectId()

    const response = await request(app)
      .post(`/api/adoptions/${user._id}/${fakePetId}`)

    expect(response.statusCode)
      .toBe(400)

  })

})