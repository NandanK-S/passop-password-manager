const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const { MongoClient } = require("mongodb");
const bodyParser = require("body-parser");
var cors = require('cors')

const app = express();
const port = process.env.PORT || 3000;

app.use(cors())
app.use(bodyParser.json());

// Connection URL
const url = process.env.MONGO_URI || "mongodb://localhost:27017";
const client = new MongoClient(url);

// Database Name
const dbName = "passop";

client.connect();
const db = client.db(dbName);

// Get all the passwords
app.get("/", async (req, res) => {
  const collection = db.collection("passwords");
  const findResult = await collection.find({}).toArray();
  
  res.json(findResult);
});

// Save all the passwords
app.post("/", async (req, res) => {
  const password = req.body;
  const collection = db.collection("passwords");
  const findResult = await collection.insertOne(password);
  
  res.send({ success: "true", result: findResult });
});

// Delete all the passwords
app.delete("/", async (req, res) => {
  const password = req.body;
  const collection = db.collection("passwords");
  const findResult = await collection.deleteOne(password);
  
  res.send({ success: "true", result: findResult });
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});
