import { jest } from "@jest/globals"
import request from "supertest"
import mongoose from "mongoose"

jest.unstable_mockModule("../src/services/adoption.service.js", () => ({
  default: {
    getAll: jest.fn(),
    create: jest.fn(),
  },
}))

const { default: app } = await import("../src/app.js")
const { default: adoptionService } = await import("../src/services/adoption.service.js")

const fakeUserId = new mongoose.Types.ObjectId().toString()
const fakePetId  = new mongoose.Types.ObjectId().toString()

const fakeAdoption = {
  _id: new mongoose.Types.ObjectId().toString(),
  user: fakeUserId,
  pet:  fakePetId,
}

const fakeAdoptionsList = [
  fakeAdoption,
  {
    _id: new mongoose.Types.ObjectId().toString(),
    user: new mongoose.Types.ObjectId().toString(),
    pet:  new mongoose.Types.ObjectId().toString(),
  },
]

beforeEach(() => {
  jest.clearAllMocks()
})

describe("GET /api/adoptions", () => {

  it("✅ Caso positivo: devuelve lista de adopciones con status 200", async () => {
    adoptionService.getAll.mockResolvedValue(fakeAdoptionsList)

    const response = await request(app).get("/api/adoptions")

    expect(response.statusCode).toBe(200)
    expect(response.body.status).toBe("success")
    expect(Array.isArray(response.body.payload)).toBe(true)
    expect(response.body.payload).toHaveLength(2)
    expect(adoptionService.getAll).toHaveBeenCalledTimes(1)
  })

  it("✅ Caso borde: devuelve array vacío cuando no hay adopciones", async () => {
    adoptionService.getAll.mockResolvedValue([])

    const response = await request(app).get("/api/adoptions")

    expect(response.statusCode).toBe(200)
    expect(response.body.payload).toEqual([])
  })

  it("❌ Caso negativo: maneja error del servidor con status 500", async () => {
    adoptionService.getAll.mockRejectedValue(new Error("Database error"))

    const response = await request(app).get("/api/adoptions")

    expect(response.statusCode).toBe(500)
    expect(response.body.status).toBe("error")
  })

})

describe("POST /api/adoptions/:uid/:pid", () => {

  it("✅ Caso positivo: crea adopción correctamente con status 201", async () => {
    adoptionService.create.mockResolvedValue(fakeAdoption)

    const response = await request(app)
      .post(`/api/adoptions/${fakeUserId}/${fakePetId}`)

    expect(response.statusCode).toBe(201)
    expect(response.body.status).toBe("success")
    expect(response.body.payload).toMatchObject({
      user: fakeUserId,
      pet:  fakePetId,
    })
    expect(adoptionService.create).toHaveBeenCalledWith(fakeUserId, fakePetId)
  })

  it("❌ Caso negativo: falla si la mascota no existe con status 400", async () => {
    adoptionService.create.mockRejectedValue(new Error("Pet not found"))

    const nonExistentPetId = new mongoose.Types.ObjectId().toString()

    const response = await request(app)
      .post(`/api/adoptions/${fakeUserId}/${nonExistentPetId}`)

    expect(response.statusCode).toBe(400)
    expect(response.body.status).toBe("error")
    expect(response.body.message).toBe("Pet not found")
  })

  it("❌ Caso negativo: falla si el usuario no existe con status 400", async () => {
    adoptionService.create.mockRejectedValue(new Error("User not found"))

    const nonExistentUserId = new mongoose.Types.ObjectId().toString()

    const response = await request(app)
      .post(`/api/adoptions/${nonExistentUserId}/${fakePetId}`)

    expect(response.statusCode).toBe(400)
    expect(response.body.status).toBe("error")
    expect(response.body.message).toBe("User not found")
  })

  it("❌ Caso borde: falla si el uid tiene formato inválido", async () => {
    adoptionService.create.mockRejectedValue(new Error("Invalid id format"))

    const response = await request(app)
      .post(`/api/adoptions/id-invalido/${fakePetId}`)

    expect(response.statusCode).toBe(400)
    expect(response.body.status).toBe("error")
  })

  it("❌ Caso borde: falla si el pid tiene formato inválido", async () => {
    adoptionService.create.mockRejectedValue(new Error("Invalid id format"))

    const response = await request(app)
      .post(`/api/adoptions/${fakeUserId}/id-invalido`)

    expect(response.statusCode).toBe(400)
    expect(response.body.status).toBe("error")
  })

  it("❌ Caso negativo: maneja error inesperado del servidor con status 400", async () => {
    adoptionService.create.mockRejectedValue(new Error("Unexpected error"))

    const response = await request(app)
      .post(`/api/adoptions/${fakeUserId}/${fakePetId}`)

    expect(response.statusCode).toBe(400)
    expect(response.body.status).toBe("error")
  })

})