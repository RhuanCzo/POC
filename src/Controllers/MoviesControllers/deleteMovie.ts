import type { Request, Response } from 'express'
import { deleteMovie } from '../../Repository/movieRepository.js'

async function deleteMovieForId(req: Request<{ id: number }>, res: Response) {
    const { id } = req.params
    console.log(id)

    try {
        deleteMovie(id)
        res.sendStatus(200)
    } catch (err) {
        console.log(err)
        res.sendStatus(400)
    }
}

export default deleteMovieForId