import mongoose from "mongoose"

const petSchema = new mongoose.Schema({

  name: String,

  adopted: {
    type: Boolean,
    default: false
  }

})

export default mongoose.model("Pet", petSchema)