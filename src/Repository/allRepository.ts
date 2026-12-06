import prisma from "../db.js"

export async function insertUser(name: string, email: string) {
    await prisma.users.create({ data: { name, email } })
}
export async function insertUserMovie(user_id: number, movie_id: number) {
    await prisma.user_movie.create({ data: { user_id, movie_id } })
}