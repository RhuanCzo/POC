import type { Request, Response } from "express"
import { insertUser } from "../../Repository/allRepository.js"

type User = {
    name: string,
    email: string
}

export async function addUser(req: Request, res: Response) {
    const { name, email } = req.body as User

    try {
        insertUser(name, email)
        res.sendStatus(200)
    } catch (err) {
        console.log(err)
        res.sendStatus(500)
    }
}