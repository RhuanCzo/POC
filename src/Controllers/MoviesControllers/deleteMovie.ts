import type { Request, Response } from 'express'
import { deleteMovie } from '../../Repository/movieRepository.js'

async function deleteMovieForId(req: Request<{ id: number }>, res: Response) {
    const id = Number(req.params.id)
    console.log(id)

    try {
        await deleteMovie(id)
        res.sendStatus(200)
    } catch (err) {
        console.log(err)
        res.sendStatus(400)
    }
}

export default deleteMovieForId