import type {Request, Response} from "express"

async function filter(req: Request, res: Response) {
    const genero = req.params
    //movieForGen = db.query(`SELECT * FROM movies WHERE gen = $1;`, [genero])
    //res.send()
}

export default filter