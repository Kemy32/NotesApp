import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import * as db from "./config/db.mjs";
import NotesRoute from "./routes/notesRoute.mjs";

dotenv.config();
const app = express();
const port = process.env.PORT || 3001;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

async function startServer() {
  try {
    await db.conncetDB();
    // console.log("Connected to the database!");

    // const dbConnection = db.getDB();
    // console.log(dbConnection);

    app.listen(port, () => {
      console.log(`Server running at port: ${port}`);
    });
  } catch (error) {
    console.error("Failed to connect to the database!", error);
    process.exit(1);
  }
}
startServer();

app.use("/notes", NotesRoute);
