import type {Request, Response} from 'express'

async function deleteMovie(req: Request, res: Response) {
    const {id} = req.params
    
    try {
        //db.query(`DELETE * FROM movies WHERE id = $1`, [id])

    } catch {

    }
}