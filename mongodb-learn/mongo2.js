// TODO: Perform CRUD on MongoDB

import mongoose from "mongoose";
import { boolean } from "zod";

await mongoose.connect(
    "mongodb+srv://user:mongodb@cluster0.mlduo9n.mongodb.net/week3"
);

const schema = mongoose.Schema({
    name: {
        type: String,
        unique: true,
        required: true,
    },
    age: {
        type: Number,
        min: 18,
        max: 99,
    },
}, { strict: false });

const Student = mongoose.model('students', schema);

// NOTE: CREATE OPERATION
// const student = new Student({
//     name: "New Data 000",
//     age: 18,
// });

// const saved = await student.save();
// console.log(saved);

// NOTE: READ OPERATION
// const docs = await Student.find();
// const doc = await Student.findOne({name: "Gandhi"});
// console.log(doc);

// NOTE: UPDATE OPERATION
// const update = await Student.updateOne({name: "Viraj"}, {name: "Gandhi"});
// const update = await Student.updateMany({age: 18},{age: 30});
// console.log(update);

// NOTE: DELETE OPERATION
// const doc = await Student.deleteMany({});
// console.log(doc);

// TODO: INSERT A FILED USE $set OPERATOR
// const doc = await Student.updateOne({name: "Viraj"}, {$set: {skills: ["A","B","C"]}});
// const doc = await Student.updateMany({}, {$set: {pokemon: "Go"}});
// console.log(doc);

// TODO: DELETE A FIELD USE $unset OPERATOR
// const doc = await Student.updateOne({name: "Viraj"}, {$unset: {pokemon: "Go"}});
// const doc = await Student.updateMany({}, {$unset: {pokemon: "Go"}});
// console.log(doc);

// TODO: USE $eq, $nq, $gt, $gte, $lt, #lte, $in, $nin
// const docs = await Student.find({age: {$gt: 20}});
// const docs = await Student.find({name: {$in: ["Viraj", "Raj"]}});
// console.log(docs);

// TODO: USE $and, $or, $not, $nor
// const docs = await Student.find({$or: [{age: 28}, {name: "Viraj"}]});
// console.log(docs);

// TODO: USE $exists, $type
// const docs = await Student.find({age: {$exists: true}});
// const docs = await Student.find({name: {$type: "string"}});
// console.log(docs);

// TODO: USE $all, $elemMatch, $size
// const docs = await Student.find({
//     skills: {
//         $all: [
//             "A",
//             "B"
//         ]
//     }
// });
// console.log(docs);
