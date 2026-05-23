const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const pizzaSchema = new Schema({
    id : Number,
    type : String,
    price : Number,
    name : String,
    image : String,
    description : String,
    ingredients : Array,
    topping : Array
})

module.exports = mongoose.model("Pizza", pizzaSchema);