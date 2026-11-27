import express from "express"
import type { Request, Response } from "express"
import indexRoutes from "./Routers/indexRoutes.js"

const app = express()
app.use(express.json())

export default app

app.get("/health", (req: Request, res: Response) => {
    res.send("OK")
})

app.use(indexRoutes)

app.listen(4000, () => console.log("server running in 4000"))