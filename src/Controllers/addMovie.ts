import type {Request, Response} from "express"

//CREATE
type Movie = {
    name: string,
    plataform: string,
    genero: string,
    status: string
}

async function addMovie(req: Request, res: Response) {
    const { name, plataform, genero, status } = req.body as Movie

    try {
        //const insertMovie = db.query`INSERT INTO movies ($1, $2, $3, $4)`, [name, plataform, genero, status]
        res.send("")    
    } catch (err) {
        console.log(err)
        res.sendStatus(404)
    }
}

export default addMovie