import type {Request, Response} from "express"
import { InsertMovie } from "../Services/allRepository.js"
//CREATE
type Movie = {
    name: string,
    plataform: string,
    genero: string,
    status: boolean
}

async function addMovie(req: Request, res: Response) {
    const { name, plataform, genero, status } = req.body as Movie

    try {
        InsertMovie(name, plataform, genero, status)
        res.sendStatus(200)    
    } catch (err) {
        console.log(err)
        res.sendStatus(404)
    }
}

export default addMovie