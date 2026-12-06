import type { Request, Response } from "express"
import { filterMovieForGen } from "../../Repository//movieRepository.js"

interface FilterQuery {
    genre?: number
}

async function filter(req: Request <{}, {}, {}, FilterQuery>, res: Response) {
    const { genre } = req.query
    console.log(typeof genre)
    const filtredMovie = await filterMovieForGen(genre)
    res.send(filtredMovie)
}

export default filter