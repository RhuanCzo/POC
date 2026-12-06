import prisma from "../db.js";

export async function InsertMovie(title: string, platform: string, sinopsis: string, genre: number, status: boolean) {
    //await db.query(`INSERT INTO movies (name, plataform, gen, whatched ) VALUES ($1, $2, $3, $4)`, [name, plataform, genero, status])
    await prisma.movies.create({
        data: { title, platform, sinopsis, genre, status }
    })
}
export async function deleteMovie(id: number) {
    //await db.query(`DELETE FROM movies WHERE id = $1`, [id])
    await prisma.movies.delete({ where: { id } })

}
export async function selectMovies() {
    //const movies = await db.query(`SELECT * FROM movies`)
    const movies = await prisma.movies.findMany()
    return movies
}
export async function filterMovieForGen(genre?: number | undefined) {
    // const movieForGen = await db.query(
    //     `SELECT * FROM movies WHERE gen = $1;`,
    //     [genero]
    const movieForGen = await prisma.movies.findMany({ where: { genre } })
    return movieForGen
}
export async function editMoviesById(id: number) {
    //const searchMovie = await db.query(`UPDATE movies SET whatched = true WHERE id = $1`, [id])
    await prisma.movies.update({
        where: { id },
        data: { whatched: true }
    })
}