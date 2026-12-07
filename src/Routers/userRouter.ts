import { Router } from "express";
import { addUser } from "../Controllers/UsersControllers/insertUser.js";

const router = Router()

router.post("/addUser", addUser)

export default router