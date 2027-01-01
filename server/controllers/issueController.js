
const Issue = require("../models/Issue");


const getAllIssues = async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? {}
            : { createdBy: req.user.id };

        const issues = await Issue.find(filter);

        res.status(200).json({
            success: true,
            count: issues.length,
            data: issues
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const updateIssue = async (req, res) => {
    try {
        const updatedIssue = await Issue.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedIssue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Issue updated successfully!",
            data: updatedIssue
        });

    } catch (error) {
        res.status(error.name === "ValidationError" || error.name === "CastError" ? 400 : 500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteIssue = async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? { _id: req.params.id }
            : {
                _id: req.params.id,
                createdBy: req.user.id
            };

        const issue = await Issue.findOneAndDelete(filter);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: "Issue not found or you are not authorized to delete it."
            });
        }

        res.status(200).json({
            success: true,
            message: "Issue deleted successfully!",
            data: issue
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};




// Create a new issue

const createIssue = async (req, res) => {
    try {
        const { title, description, category, priority } = req.body;

        const newIssue = await Issue.create({
            title,
            description,
            category,
            priority,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Issue created successfully!",
            data: newIssue
        });

    } catch (error) {
        res.status(
            error.name === "ValidationError" ? 400 : 500
        ).json({
            success: false,
            message: error.message
        });
    }
};


module.exports = { createIssue ,getAllIssues , updateIssue , deleteIssue};
