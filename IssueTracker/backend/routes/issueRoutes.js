const express = require("express");

const Issue = require("../models/Issue");
const User = require("../models/User");
const Comment = require("../models/Comment");

const { verifyToken, adminOnly } =
    require("../middleware/auth");

const router = express.Router();

// Get dashboard counts
router.get("/dashboard", verifyToken, async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? {}
            : {
                $or: [
                    { createdBy: req.user.id },
                    { assignedTo: req.user.id }
                ]
            };

        const issues = await Issue.find(filter);

        res.json({
            total: issues.length,
            open: issues.filter(i => i.status === "Open").length,
            inProgress: issues.filter(
                i => i.status === "In Progress"
            ).length,
            closed: issues.filter(
                i => i.status === "Closed"
            ).length
        });

    } catch (error) {
        res.status(500).json({ message: "Dashboard error" });
    }
});

// Create issue
router.post("/", verifyToken, async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const issue = await Issue.create({
            title,
            description,
            priority,
            createdBy: req.user.id
        });

        res.status(201).json(issue);

    } catch (error) {
        res.status(500).json({ message: "Unable to create issue" });
    }
});

// Get issues
router.get("/", verifyToken, async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? {}
            : {
                $or: [
                    { createdBy: req.user.id },
                    { assignedTo: req.user.id }
                ]
            };

        const issues = await Issue.find(filter)
            .populate("createdBy", "name email")
            .populate("assignedTo", "name email")
            .sort({ createdAt: -1 });

        res.json(issues);

    } catch (error) {
        res.status(500).json({ message: "Unable to fetch issues" });
    }
});

// Edit issue
router.put("/:id", verifyToken, async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const isAdmin = req.user.role === "admin";
        const isOwner = issue.createdBy.toString() === req.user.id;
        const isAssignee = issue.assignedTo?.toString() === req.user.id;

        if (!isAdmin && !isOwner && !isAssignee) {
            return res.status(403).json({
                message: "You cannot update this issue"
            });
        }

        const allowedFields = isAdmin
            ? ["title", "description", "priority", "status", "assignedTo"]
            : isAssignee
                ? ["status"]
                : ["title", "description", "priority"];

        for (const field of allowedFields) {
            if (req.body[field] !== undefined) {
                if (field === "assignedTo" && req.body[field]) {
                    const user = await User.findById(req.body[field]);

                    if (!user || user.role !== "user") {
                        return res.status(400).json({
                            message: "Select a valid user"
                        });
                    }
                }

                issue[field] = req.body[field];
            }
        }

        await issue.save();

        res.json({
            message: "Issue updated successfully",
            issue
        });

    } catch (error) {
        res.status(500).json({ message: "Unable to update issue" });
    }
});

// Delete issue - Admin only
router.delete("/:id", verifyToken, adminOnly, async (req, res) => {
    try {
        const issue = await Issue.findByIdAndDelete(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        await Comment.deleteMany({ issue: req.params.id });

        res.json({
            message: "Issue deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: "Unable to delete issue" });
    }
});

// Get registered users - Admin only
router.get("/users/list", verifyToken, adminOnly, async (req, res) => {
    const users = await User.find({ role: "user" })
        .select("name email");

    res.json(users);
});

// Add comment
router.post("/:id/comments", verifyToken, async (req, res) => {
    try {
        const { message } = req.body;

        if (!message?.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty"
            });
        }

        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const isAdmin = req.user.role === "admin";
        const canAccess =
            issue.createdBy.toString() === req.user.id ||
            issue.assignedTo?.toString() === req.user.id;

        if (!isAdmin && !canAccess) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const comment = await Comment.create({
            issue: issue._id,
            user: req.user.id,
            message: message.trim()
        });

        res.status(201).json(comment);

    } catch (error) {
        res.status(500).json({
            message: "Unable to add comment"
        });
    }
});

// Get comments
router.get("/:id/comments", verifyToken, async (req, res) => {
    try {
        const issue = await Issue.findById(req.params.id);

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found"
            });
        }

        const canAccess =
            req.user.role === "admin" ||
            issue.createdBy.toString() === req.user.id ||
            issue.assignedTo?.toString() === req.user.id;

        if (!canAccess) {
            return res.status(403).json({
                message: "Access denied"
            });
        }

        const comments = await Comment.find({
            issue: req.params.id
        }).populate("user", "name");

        res.json(comments);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch comments"
        });
    }
});

module.exports = router;