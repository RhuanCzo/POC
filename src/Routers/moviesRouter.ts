import { Router } from "express"
import addMovie from "../Controllers/MoviesControllers/addMovie.js"
import searchMovies from "../Controllers/MoviesControllers/searchMovies.js"
import editMovie from "../Controllers/MoviesControllers/editMovie.js"
import deleteMovieForId from "../Controllers/MoviesControllers/deleteMovie.js"
import filter from "../Controllers/MoviesControllers/filterGenMovie.js"

const router = Router()

router.post("/addMovie", addMovie)
router.get("/filterMovies", filter)
router.get("/searchMovie", searchMovies)
router.delete("/deleteMovie/:id", deleteMovieForId)
router.put("/editMovie/:id", editMovie)

export default router

