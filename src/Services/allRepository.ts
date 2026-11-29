import db from "../db.js";

export async function InsertMovie(name: string, plataform: string, genero: string, status: boolean) {
    await db.query(`INSERT INTO movies (name, plataform, gen, whatched ) VALUES ($1, $2, $3, $4)`, [name, plataform, genero, status])
}
export async function deleteMovie (id: number) {
    await db.query(`DELETE FROM movies WHERE id = $1`, [id])
}
export async function SelectMovies () {
    const movies = await db.query(`SELECT * FROM movies`)
    return movies.rows
}
export async function filterMovieForGen(genero?: string) {
    const movieForGen = await db.query(
        `SELECT * FROM movies WHERE gen = $1;`,
        [genero]
    )

    return movieForGen.rows
}
export async function editMoviesById (id: number) {
    const searchMovie = await db.query(`UPDATE movies SET whatched = true WHERE id = $1`, [id])
}
