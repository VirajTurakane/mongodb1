import mongoose from "mongoose";

export const userSchema = mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});
