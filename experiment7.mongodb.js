const { MongoClient } = require("mongodb");

const client = new MongoClient("mongodb://127.0.0.1:27017");

async function main() {
  try {
    await client.connect();
    const students = client.db("collegeDB").collection("students");

    await students.insertOne({
      rollNo: 101,
      name: "Rahul Sharma",
      branch: "CSE",
      marks: 85
    });

    console.log(await students.find().toArray());
  } finally {
    await client.close();
  }
}

main().catch(console.error);