import mongoose from "mongoose";

// TODO: Create a collection in mongoDB and store data

// NOTE: Connecting to mongoDB
const connectionResponse = await mongoose.connect(
  "mongodb+srv://user:mongodb@cluster0.mlduo9n.mongodb.net/week3",
);
if (connectionResponse) {
  console.log("MongoDB connected...");
}

//NOTE: Creating a schema
const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: String,
  },
  { strict: false },
);

// NOTE: Creating a model; users is a collection name
const User = mongoose.model("users", userSchema);

// NOTE: Creating a instance
const user = new User({
  name: "Viraj T",
  email: "abc@gmail.com",
});

// NOTE: Calling the saveData(); Data will be stored in mongoDB
await user.save();

// TODO: Read collection users

const allUsers = await User.find();
console.log("All users =", allUsers);

const user = await User.findOne({ email: "abc@gmail.com" });
console.log(user);

const userWithID = await User.findById("680f610af858663faf28200c");
console.log(userWithID);

try {
  const data = await User.findOneAndUpdate(
    { email: "abc@gmail.com" }, // filter by ID or other criteria
    { $set: { newField: "value" } }, // set the new field
    { new: true }, // return the updated document
  );

  await User.updateMany({}, { $set: { pokemon: "Go" } });

  await User.deleteMany({ pokemon: "Go" });
} catch (error) {
  console.error("Error updating document:", error);
}
