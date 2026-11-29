import type { Request, Response } from "express"
import { filterMovieForGen } from "../Services/allRepository.js"

interface FilterQuery {
    genero?: string
}

async function filter(req: Request <{}, {}, {}, FilterQuery>, res: Response) {
    const { genero } = req.query
    console.log(typeof genero)
    const filtredMovie = await filterMovieForGen(genero)
    res.send(filtredMovie)
}

export default filter