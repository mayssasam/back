// Import required modules
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ path: './config/.env' });

// Import User model
const User = require('./models/User');

// Initialize Express application
const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Connect to MongoDB
// This function establishes a connection to the MongoDB database
const connectDB = async () => {
  try {
    // Connect to MongoDB using the URI from .env
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection failed:', error.message);
    // Exit the process if connection fails
    process.exit(1);
  }
};

// Connect to database
connectDB();

// ==================== ROUTES ====================

/**
 * GET /api/users
 * Retrieve all users from the database
 */
app.get('/api/users', async (req, res) => {
  try {
    // Find all users in the database
    const users = await User.find();
    
    // Return users with a success response
    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    // Handle any errors that occur during the request
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * POST /api/users
 * Add a new user to the database
 * Request body should contain: firstName, lastName, email, phone, address
 */
app.post('/api/users', async (req, res) => {
  try {
    // Create a new user with the data from the request body
    const newUser = await User.create(req.body);
    
    // Return the newly created user with a success response
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: newUser,
    });
  } catch (error) {
    // Handle validation errors or database errors
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * PUT /api/users/:id
 * Edit a user by their ID
 * Request parameter: id (user's MongoDB ObjectId)
 * Request body should contain the fields to update
 */
app.put('/api/users/:id', async (req, res) => {
  try {
    // Get the user ID from the request parameters
    const userId = req.params.id;
    
    // Validate if the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID',
      });
    }
    
    // Find the user by ID and update with new data
    // { new: true } returns the updated user instead of the old one
    const updatedUser = await User.findByIdAndUpdate(userId, req.body, {
      new: true,
      runValidators: true,
    });
    
    // Check if user exists
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    
    // Return the updated user with a success response
    res.status(200).json({
      success: true,
      message: 'User updated successfully',
      data: updatedUser,
    });
  } catch (error) {
    // Handle any errors that occur during the update
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

/**
 * DELETE /api/users/:id
 * Remove a user by their ID
 * Request parameter: id (user's MongoDB ObjectId)
 */
app.delete('/api/users/:id', async (req, res) => {
  try {
    // Get the user ID from the request parameters
    const userId = req.params.id;
    
    // Validate if the ID is a valid MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid user ID',
      });
    }
    
    // Find and delete the user by ID
    const deletedUser = await User.findByIdAndDelete(userId);
    
    // Check if user exists
    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    
    // Return a success response confirming the deletion
    res.status(200).json({
      success: true,
      message: 'User deleted successfully',
      data: deletedUser,
    });
  } catch (error) {
    // Handle any errors that occur during the deletion
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ==================== SERVER STARTUP ====================

// Define the port from environment variables or use 3000 as default
const PORT = process.env.PORT || 3000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`✓ Server is running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log(`  GET    http://localhost:${PORT}/api/users`);
  console.log(`  POST   http://localhost:${PORT}/api/users`);
  console.log(`  PUT    http://localhost:${PORT}/api/users/:id`);
  console.log(`  DELETE http://localhost:${PORT}/api/users/:id`);
});
