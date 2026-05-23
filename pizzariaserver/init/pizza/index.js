const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const pizzadata = require("./pizzadata");
const Pizza = require("../../models/Pizza.js");

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017/pizzariaDb")
.then((res) => {
    console.log("Database connected");
});

const initDB = () => {
    Pizza.insertMany(pizzadata.data);
    // Pizza.deleteMany({});
    console.log("Database initialized");
}

initDB();