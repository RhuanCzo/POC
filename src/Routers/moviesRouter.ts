import { Router } from "express"
import addMovie from "../Controllers/addMovie.js"
import searchMovies from "../Controllers/searchMovies.js"
import editMovie from "../Controllers/editMovie.js"

const router = Router()

router.post("/addMovie", addMovie)
router.get("/searchMoive", searchMovies)
router.put("/editMovie", editMovie)

export default router

