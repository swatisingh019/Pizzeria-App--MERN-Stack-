const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const ingredientsSchema = new Schema({
    id : Number,
    tname : String,
    price : Number,
    image : String
});

module.exports = mongoose.model("Ingredients", ingredientsSchema);