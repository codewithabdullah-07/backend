const express = require("express"); // import
const mongoose = require("mongoose"); // import mongoose
const app = express(); // create express by calling express
const User = require("./models/User"); // import user model
const port = 3000;

app.use(express.json()); // middleware to parse json

mongoose
  .connect(
    "mongodb+srv://dotatib493_db_user:z8r6dfAUcbG4YLgy@cluster0.zmkcaj3.mongodb.net",
  )
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Error connecting to MongoDB", err);
  });

const todos = [
  { id: 1, todo: "Sehri krlo biryani khalo" },
  { id: 2, todo: "Samose khalo" },
  { id: 3, todo: "Pasta khalo" },
];

app.get("/", (req, res) => {
  res.send("Hello World");
});

app.get("/todos", (req, res) => {
  res.send(todos);
});

app.get("/todos/:todoId", (req, res) => {
  res.send(todos);
});

app.post("/user", async (req, res) => {
  try {
    console.log(req.body);
    const user = new User(req.body);
    const savedUser = await user.save();
    res.status(201).send(savedUser);
  } catch (error) {
    console.error("Error creating user", error);
    res.status(500).send("Error creating user");
  }
});

app.get("/user", async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).send(users);
  } catch (error) {
    console.error("Error fetching users", error);
    res.status(500).send("Error fetching users");
  }
});

app.listen(port, () => {
  console.log(`Server is listening on ${port}..`);
});
