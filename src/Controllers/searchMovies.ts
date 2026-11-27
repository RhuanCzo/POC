import type { Request, Response } from "express"

//READ
async function searchMovies(req: Request, res: Response) {

    try {
        //const movies = db.query(`SELECT * FROM movies`)
        //res.send(movies)
    } catch (err) {
        console.log(err)
    }
}

export default searchMovies 