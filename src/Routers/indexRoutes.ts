import { Router } from "express"
import moviesRouter from './moviesRouter.js'
import userRouter from "./userRouter.js"

const router = Router()

router.use(moviesRouter, userRouter)

export default router
