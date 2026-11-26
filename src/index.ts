import express from "express"
import type { Request, Response } from "express"
//import db from "./db.js"

const app = express()
app.use(express.json())

app.get("/health", (req: Request, res: Response) => {
    res.send("OK")
})

app.listen(4000, () => console.log("server running in 4000"))