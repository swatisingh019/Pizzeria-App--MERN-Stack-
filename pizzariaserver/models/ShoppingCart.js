const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const cartSchema = new Schema({
    id : Number,
    name : String,
    image : String,
    price : Number,
    description : String,
    type : String,
    quantity : Number
});

module.exports = mongoose.model("ShoppingCart", cartSchema);