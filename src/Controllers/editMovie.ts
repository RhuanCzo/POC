import type {Request, Response} from "express"

//UPDATE
type Id = {
    id: string
}
async function editMovie(req: Request, res: Response) {
    const { id } = req.params as Id
    //const searchMovie = db.query(`UPADATE movies SET status = "assistido", description = "sla" WHERE id = $1`, [id])

    try {

    } catch (err) {
        console.log(err)
    }
}

export default editMovie