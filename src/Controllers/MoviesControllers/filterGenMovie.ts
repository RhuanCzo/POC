import type { Request, Response } from "express"
import { filterMovieForGen } from "../../Repository//movieRepository.js"

interface FilterQuery {
    genre?: string
}

async function filter(req: Request <{}, {}, {}, FilterQuery>, res: Response) {
    const { genre } = req.query
    console.log(genre)
    const filtredMovie = await filterMovieForGen(genre)
    res.send(filtredMovie)
}

export default filter