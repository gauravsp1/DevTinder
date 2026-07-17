import { MongoClient } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const client = new MongoClient(process.env.MONGODB_URI);
const dbName = "UserData";

export async function connectToDatabase() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");

    const database = client.db(dbName);
    const usersCollection = database.collection("users");

    const newData = {
      firstName: "Test",
      age: 25,
      profession: "Software Engineer",
    };
    await usersCollection.insertMany([newData]);
    console.log("Data inserted into MongoDB:", newData);

    const count = await usersCollection.find({ firstName: "Gaurav" }).count();
    console.log("Total", count);

    const data = await usersCollection.find({}).toArray();
    console.log("Data from MongoDB:", data);
    return data;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}

connectToDatabase();
