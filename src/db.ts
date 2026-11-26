import { Client } from "pg"

const connection = new Client({
    user: "postgres",
    password: "postgres",
    database: "Poc",
    host: "localhost",
    port: 5432
})

const db = await connection.connect()

export default db