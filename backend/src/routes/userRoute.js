// const express = require('express');
// const router = express.Router();
// const User = require('../models/User');

// // Create a new user
// router.post('/', async (req,res)=>{
//     try {
//         const user = User.create(req.body);
//         console.log("User created:", user);
//         res.status(201).json(user); 
//         res.json({message: "User created successfully", user});
//     } catch (error) {
//         console.log("User not created:", error);
//         res.status(500).json({message: "Internal server error"});
//     }
// })
// module.exports = router;

import express from 'express';
import {createUser, getAllUsers, getUserById} from '../controllers/user.controller.js';
const router = express.Router();

// Create a new user
router.post('/', createUser);
// Get all users
router.get('/', getAllUsers);
// Get user by ID
router.get('/:id', getUserById);

export default router;