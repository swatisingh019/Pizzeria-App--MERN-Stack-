const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const ingredientsdata = require("./ingredientsdata");
const Ingredients = require("../../models/Ingredients.js");

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017/pizzariaDb")
.then((res) => {
    console.log("Database connected");
});

const initDB = () => {
    Ingredients.insertMany(ingredientsdata.data);
    console.log("Database Initialized");
}

initDB();