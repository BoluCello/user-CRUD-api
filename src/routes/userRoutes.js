import express from "express"
import { createUser, deleteUser, getUser, updateUser } from "../controllers/userController.js"

const router = express.Router()



router.post('/create', createUser)

router.get('/:id', getUser)

router.put('/update/:id', updateUser)

router.delete('/delete/:id', deleteUser)

export default router