import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { // This field will store the 'username' from the frontend
        type: String,
        required: true,
        unique: true, // Make sure username is unique
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6, // Match frontend validation for consistency
    },
    // Add other fields like profilePic, gender if needed
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;