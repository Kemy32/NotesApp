import { MongoClient, ServerApiVersion } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const url = process.env.Mongo_DB;
const dbName = process.env.DB_NAME;
let db;

// console.log("=== DEBUG: MongoDB URL loaded ===", url ? "✓" : "✗");
// console.log("=== DEBUG: dbName ===", dbName);

// function connect(callback) {
//   MongoClient.connect(url, (err, client) => {
//     if (err) {
//       return callback(err);
//     } else {
//       db = client.db(dbName);
//       callback();
//     }
//   });
// }

const client = new MongoClient(url, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});
async function conncetDB() {
  try {
    console.log("Connecting to MongoDB...");
    await client.connect();

    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );

    // Set the database
    db = client.db(dbName);
    return db;
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

function getDB() {
  if (!db) {
    throw new Error("Database not connected.");
  }
  return db;
}

export { conncetDB, getDB };
