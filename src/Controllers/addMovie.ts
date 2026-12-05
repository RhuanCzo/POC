import type {Request, Response} from "express"
import { InsertMovie } from "../Services/allRepository.js"
//CREATE
type Movie = {
    name: string,
    platform: string,
    genero: string,
    status: boolean
}

async function addMovie(req: Request, res: Response) {
    const { name, platform, genero, status } = req.body as Movie

    try {
        InsertMovie(name, platform, genero, status)
        res.sendStatus(200)    
    } catch (err) {
        console.log(err)
        res.sendStatus(404)
    }
}

export default addMovie