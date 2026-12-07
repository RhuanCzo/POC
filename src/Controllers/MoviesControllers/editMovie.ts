import type { Request, Response } from "express"
import { editMoviesById } from "../../Repository/movieRepository.js"

//UPDATE
async function editMovie(req: Request, res: Response) {
    const id = Number(req.params.id)
    const { title, platform, sinopsis, genre, status } = req.body
    try {
        await editMoviesById(id, title, platform, sinopsis, genre, status)
        res.sendStatus(200)
    } catch (err) {
        console.log(err)
    }
}

export default editMovie