import { MongoClient } from "mongodb";
const client = new MongoClient(process.env.MONGODB_URI!);

export const connectMongoDB = async () => {
    await client.connect();
    return client;
};

export const db = client.db("pizzahub");
export { client };