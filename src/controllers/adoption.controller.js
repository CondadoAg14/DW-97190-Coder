import adoptionService from "../services/adoption.service.js"

export const getAdoptions = async (req, res) => {

  try {

    const adoptions = await adoptionService.getAll()

    res.status(200).json({
      status: "success",
      payload: adoptions
    })

  } catch (error) {

    res.status(500).json({
      status: "error",
      message: error.message
    })

  }

}

export const createAdoption = async (req, res) => {

  try {

    const { uid, pid } = req.params

    const adoption = await adoptionService.create(uid, pid)

    res.status(201).json({
      status: "success",
      payload: adoption
    })

  } catch (error) {

    res.status(400).json({
      status: "error",
      message: error.message
    })

  }

}