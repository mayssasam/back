// Import mongoose
const mongoose = require('mongoose');

// Define the User Schema
// This schema defines the structure of a user document in MongoDB
const userSchema = new mongoose.Schema(
  {
    // User's first name
    firstName: {
      type: String,
      required: [true, 'Please provide a first name'],
      trim: true,
    },
    // User's last name
    lastName: {
      type: String,
      required: [true, 'Please provide a last name'],
      trim: true,
    },
    // User's email address (must be unique)
    email: {
      type: String,
      required: [true, 'Please provide an email'],
      unique: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please provide a valid email'],
    },
    // User's phone number
    phone: {
      type: String,
      required: [true, 'Please provide a phone number'],
    },
    // User's address
    address: {
      type: String,
      trim: true,
    },
  },
  // Add timestamps: createdAt and updatedAt
  { timestamps: true }
);

// Create and export the User model
const User = mongoose.model('User', userSchema);

module.exports = User;
