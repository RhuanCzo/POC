import pkg from "pg"

const { Pool } = pkg

const configDatabase = {
    connectionString: "postgres://postgres:postgres@localhost:5432/POC-1"
}

const db = new Pool(configDatabase)

export default db