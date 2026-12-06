import type { Request, Response } from "express"
import { selectMovies } from "../../Repository//movieRepository.js"

//READ
async function searchMovies(req: Request, res: Response) {
    const movies = await selectMovies()
    res.send(movies)
}

export default searchMovies 