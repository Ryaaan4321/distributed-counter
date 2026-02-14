import dotenv from 'dotenv';
dotenv.config();
import { MongoClient } from "mongodb";
const connectionString = process.env.MONGO_URI
console.log(process.env.MONGO_URI);
console.log("cs == ", connectionString);
const client = new MongoClient(connectionString);

let conn;

conn = await client.connect();

let clientDb = conn.db('distributed-db');
export default clientDb;