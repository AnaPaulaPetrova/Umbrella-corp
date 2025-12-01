import {Pool} from "pg"

const url = "postgresql://neondb_owner:npg_4GahAyQ9ovPj@ep-old-fog-aciar35f-pooler.sa-east-1.aws.neon.tech/neondb?sslmode=require";

const database = new Pool ({
    connectionString:url
})

export default database;