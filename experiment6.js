const express = require("express");
const { buildSchema } = require("graphql");
const { createHandler } = require("graphql-http/lib/use/express");

const schema = buildSchema(`
  type Student { id: ID!, name: String!, branch: String! }
  type Query { hello: String, students: [Student] }
`);

const root = {
  hello: () => "Hello World",
  students: () => [{ id: "1", name: "Rahul", branch: "CSE" }],
};

const app = express();
app.all("/graphql", createHandler({ schema, rootValue: root }));
app.listen(4000, () => console.log("http://localhost:4000/graphql"));