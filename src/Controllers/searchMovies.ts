import type { Request, Response } from "express"
import { SelectMovies } from "../Services/allRepository.js"

//READ
async function searchMovies(req: Request, res: Response) {
    const movies = await SelectMovies()
    res.send(movies)
}

export default searchMovies 