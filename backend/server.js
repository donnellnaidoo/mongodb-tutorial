const express = require('express');
const mongoose = require("mongoose");
const cors = require("cors");
const { use } = require('react');

const app = express();

app.use(cors());
app.use(express.json());


mongoose.connect("mongodb+srv://donnellnaidoo6_db_user:6CyLu0ZQmWmo93I1@cluster0.yh4cqr8.mongodb.net/?appName=Cluster0")
.then(()=>{console.log("Connected to MongoDB")})
.catch((error)=>{console.log("Error connecting to MongoDB", error)})

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
});

const User = mongoose.model("User", userSchema);

app.post("/add-user", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.status(201).json({ message: "User added successfully" });
        
    } catch (error) {
        console.error("Error adding user:", error.message);
        res.status(500).json({ message: "Error adding user" });
    }
})

app.get("/get-users", async (req, res) =>{
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error.message);
        res.status(500).json({ message: "Error fetching users" });
    }

});
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});