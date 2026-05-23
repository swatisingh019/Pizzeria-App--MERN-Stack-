const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const Pizza = require("./models/Pizza");
const Ingredient = require("./models/Ingredients");
const ShoppingCart = require("./models/ShoppingCart");
const User = require("./models/Users");

app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://localhost:27017/pizzariaDb")
.then((res) => {
    console.log("Database connected");
});

//register route
app.post("/register", async(req,res) => {
    try{
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if(existingUser){
            return res.json("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = new User({
            email,
            password : hashedPassword
        });
        const savedUser = await newUser.save();
        res.json(savedUser);
    }
    catch(error){
        res.json(error);
    }
});

//login route
app.post("/login", async(req,res) => {
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if(!user){
            return res.json("User not found");
        }

        const validPassword = await bcrypt.compare(
            password,
            user.password
        );

        if(!validPassword){
            return res.json("Invalid password");
        }

        const token = jwt.sign(
            { id : user._id },
            "secretkey"
        );

        res.json({
            message : "Login successful",
            token
        });
    }
    catch(error){
        res.json(error);
    }
});

//fetch pizza
app.get("/pizza", async(req,res) => {
    try {
        const data = await Pizza.find();
        res.json(data);
    }
    catch(error){
        res.json(error);
    }
});


//fetch ingredients
app.get("/ingredients", async(req,res) => {
    try {
        const data = await Ingredient.find();
        res.json(data);
    }
    catch(error){
        res.json(error);
    }
});


//fetch shopping cart
app.get("/cart", async(req, res) => {
    try {
        const data = await ShoppingCart.find();
        res.json(data);
    }
    catch(error){
        res.json(error);
    }
});


//add into cart
app.post("/cart", async(req, res) => {
    try{
        const cartItem = new ShoppingCart(req.body);
        const savedItem = await cartItem.save();
        res.json(savedItem);
    }
    catch(error){
        res.json(error);
    }
});


//Update quantity in cart:
app.put("/cart/:id", async(req,res) => {
    try{
        let { id } = req.params;
        const updateQuantity = await ShoppingCart.findByIdAndUpdate(
            id, 
            {quantity : req.body.quantity}, 
            {returnDocument : "after"
            
        });
        res.json(updateQuantity);
    }
    catch(error){
        res.json(error);
    }
});

//delete in cart
app.delete("/cart/:id", async(req,res) => {
    try{
        let { id } = req.params;
        const deletedItem = await ShoppingCart.findByIdAndDelete(id);
        console.log(deletedItem);
        res.json(deletedItem);
    }
    catch(error){
        res.json(error);
    }
});

app.delete("/cart", async(req,res) => {
    try{
        const deletedItem = await ShoppingCart.deleteMany({});
        res.json(deletedItem);
    }
    catch(error){
        res.json(error);
    }
});

app.listen(8081, () =>{
    console.log("server listening at port 8081");
});
