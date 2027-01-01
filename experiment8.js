const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function main() {
  try {
    await client.connect();
    const students = client.db("studentDB").collection("students");

    // Clears old records so reruns give the same output
    await students.deleteMany({});

    // 1. Insert 5 students
    await students.insertMany([
      { rollNo: 101, name: "Rahul", age: 19, branch: "CSE" },
      { rollNo: 102, name: "Priya", age: 21, branch: "IT" },
      { rollNo: 103, name: "Aman", age: 22, branch: "CSE" },
      { rollNo: 104, name: "Sneha", age: 20, branch: "ECE" },
      { rollNo: 105, name: "Vikas", age: 23, branch: "ME" }
    ]);
    console.log("All students:", await students.find().toArray());

    // 2. Find students older than 20
    console.log("Older than 20:", await students.find({ age: { $gt: 20 } }).toArray());

    // 3. Update age using $set
    await students.updateOne({ rollNo: 101 }, { $set: { age: 20 } });
    console.log("After update:", await students.findOne({ rollNo: 101 }));

    // 4. Delete one student
    await students.deleteOne({ rollNo: 105 });
    console.log("After delete:", await students.find().toArray());
  } finally {
    await client.close();
  }
}

main().catch(console.error);