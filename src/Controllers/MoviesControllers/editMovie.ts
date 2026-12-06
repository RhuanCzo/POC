import type {Request, Response} from "express"
import { editMoviesById } from "../../Repository/movieRepository.js"

//UPDATE
type Id = {
    id: number
}
async function editMovie(req: Request<{id: number}>, res: Response) {
    const { id } = req.params as Id
    
    try {
        await editMoviesById(id)
        res.sendStatus(200)

    } catch (err) {
        console.log(err)
    }
}

export default editMovie