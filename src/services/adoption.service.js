import Adoption from "../models/adoption.js"
import User from "../models/user.js"
import Pet from "../models/pet.js"

class AdoptionService {

  async getAll() {

    return await Adoption.find()
      .populate("owner")
      .populate("pet")

  }

  async create(uid, pid) {

    const user = await User.findById(uid)

    const pet = await Pet.findById(pid)

    if (!user || !pet) {
      throw new Error("User or pet not found")
    }

    if (pet.adopted) {
      throw new Error("Pet already adopted")
    }

    pet.adopted = true

    await pet.save()

    return await Adoption.create({
      owner: uid,
      pet: pid
    })

  }

}

export default new AdoptionService()