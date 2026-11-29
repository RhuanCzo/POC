import { Router } from "express"
import addMovie from "../Controllers/addMovie.js"
import searchMovies from "../Controllers/searchMovies.js"
import editMovie from "../Controllers/editMovie.js"
import deleteMovieForId from "../Controllers/deleteMovie.js"
import filter from "../Controllers/filterGenMovie.js"

const router = Router()

router.post("/addMovie", addMovie)
router.get("/filterMovies", filter)
router.get("/searchMovie", searchMovies)
router.delete("/deleteMovie/:id", deleteMovieForId)
router.put("/editMovie/:id", editMovie)

export default router

