const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../Model/User");

const router = express.Router();

router.post('/signup',async (req, res) => {
    const { username, email, password } = req.body;
     const existingUser = await User.findOne({ email });
     if(existingUser) return res.status(400).json({ message: 'User already exists' });

     const hashedPassword = await bcrypt.hash(password, 12);
     const newUser = new User({ username, email, password: hashedPassword });
     await newUser.save();
     res.status(201).json({ message: 'User created successfully' });
});


router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return  res.status(404).json({ message: 'User not found' });

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if(!isPasswordCorrect) return res.status(400).json({ message: 'Invalid password' });

    res.status(200).json({ message: 'Login successful' });
});

module.exports = router;