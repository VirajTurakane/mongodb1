import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models.js";
dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT;
const CONNECTION_STRING = process.env.MONGODB_URL;

// Connect to mongodb
await mongoose.connect(CONNECTION_STRING);

app.post("/create", async (req, res) => {
  const body = req.body;

  console.log(body);

  const user = new User({
    name: body.name,
    email: body.email,
    age: body.age,
  });

  await user.save();

  return res.json({
    user,
  });
});

app.listen(PORT, () => console.log(`Server is running on port : ${PORT}`));

// MongooseODM - Object document mapping

// PrismaORM - Object relational mapping
