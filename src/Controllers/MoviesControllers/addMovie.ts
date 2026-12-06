import type {Request, Response} from "express"
import { InsertMovie } from "../../Repository//movieRepository.js"
//CREATE
type Movie = {
    title: string,
    platform: string,
    sinopsis: string,
    genre: number,
    status: boolean
}

async function addMovie(req: Request, res: Response) {
    const { title, platform, sinopsis, genre, status } = req.body as Movie

    try {
        InsertMovie(title, platform, sinopsis, genre, status)
        res.sendStatus(200)    
    } catch (err) {
        console.log(err)
        res.sendStatus(404)
    }
}

export default addMovie