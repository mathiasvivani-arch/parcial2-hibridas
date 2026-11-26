import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017";

const client = new MongoClient(uri);

const db = client.db("AH20232CP1");

// Conectar con MongoDB
export async function connectDB() {
    await client.connect();

    console.log("Conectado correctamente a MongoDB");

    return db;
}

export default db;

