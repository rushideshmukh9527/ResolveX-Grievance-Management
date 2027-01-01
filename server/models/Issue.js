
const mongoose = require("mongoose");

// Define the structure of an issue
const issueSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },
        createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
},

        category: {
            type: String,
            required: true,
            enum: ["Water", "Electricity", "Internet", "Infrastructure", "Other"]
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        status: {
            type: String,
            enum: ["Pending", "In Progress", "Resolved"],
            default: "Pending"
        }
    },
    {
        timestamps: true
    }
);

// Create and export the Issue model
const Issue = mongoose.model("Issue", issueSchema);

module.exports = Issue;
