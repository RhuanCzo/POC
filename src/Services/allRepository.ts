import prisma from "../db.js";

export async function InsertMovie(name: string, platform: string, genero: string, status: boolean) {
    //await db.query(`INSERT INTO movies (name, plataform, gen, whatched ) VALUES ($1, $2, $3, $4)`, [name, plataform, genero, status])
    await prisma.movies.create({
        data: { name, platform, "gen": genero, "whatched": status }
    })
}
export async function deleteMovie(id: number) {
    //await db.query(`DELETE FROM movies WHERE id = $1`, [id])
    await prisma.movies.delete({ where: { id } })

}
export async function SelectMovies() {
    //const movies = await db.query(`SELECT * FROM movies`)
    const movies = await prisma.movies.findMany()
    return movies
}
export async function filterMovieForGen(gen?: string | undefined) {
    // const movieForGen = await db.query(
    //     `SELECT * FROM movies WHERE gen = $1;`,
    //     [genero]
    const movieForGen = await prisma.movies.findMany({ where: { gen } })
    return movieForGen
}
export async function editMoviesById(id: number) {
    //const searchMovie = await db.query(`UPDATE movies SET whatched = true WHERE id = $1`, [id])
    await prisma.movies.update({
        where: { id },
        data: { whatched: true }
    })
}
export async function selectDescription(movie_id: number) {
    await prisma.descriptions.findFirst({ where: { movie_id } })
}
export async function insertDescription(id: number, description: string, movie_id: number) {
    await prisma.descriptions.create({ data: { user_id: id, movie_id, description } })
}
export async function updateDescription(id: number, description: string) {
    await prisma.descriptions.update({ where: { id }, data: { description: description } })
}
export async function deleteDescription(id: number) {
    await prisma.descriptions.delete({where: {id}})
}
export async function insertUser(name: string, email: string) {
    await prisma.users.create({ data: { name, email } })
}
export async function insertUserMovie(user_id: number, movie_id: number) {
    await prisma.user_movie.create({ data: { user_id, movie_id } })
}