import express from "express";
import "dotenv/config";
import { MongoClient, ObjectId } from "mongodb";

const app = express();

const port = 8000;

const client = new MongoClient(process.env.MONGODB_URI);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const mongoCliient = await connectToMongoDB();
const db = mongoCliient.db("misssion-scic");
const productCollection = db.collection("products");

app.get("/ ", (req, res) => {
  res.send("Hello World from PH..");
});

app.post("/product", async (req, res) => {
  const product = req.body;
  const result = await productCollection.insertOnetOne(data);

  res.send(result);
});

app.get("/products", async (req, res) => {
  const result = await productCollection.find().toArray();

  res.send(result);
});

app.get("/product/:id", async (req, res) => {
  const id = req.params.id;

  const query = { _id: new ObjectId(id) };

  const result = await productCollection.findOne(query);

  res.send(result);
});

app.patch("/product/:id", async (req, res) => {
  const id = req.params.id;

  const updatedProduct = req.body;

  const filter = { _id: new ObjectId(id) };

  const updateDoc = {
    $set: updatedProduct,
  };

  const result = await productCollection.updateOne(filter, updateDoc);

  res.send(result);
});

app.delete("/product/:id", async (req, res) => {
  const id = req.params.id;

  const query = { _id: new ObjectId(id) };

  const result = await productCollection.deleteOne(query);

  res.send(result);
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
