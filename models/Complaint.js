const mongoose = require("mongoose");
const mongoosePaginate = require("mongoose-paginate-v2");

const complaintSchema = new mongoose.Schema(
    {
        complaintId: {
            type: String,
            required: true,
            unique: true
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        category: {
            type: String,
            default: "Others"
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High", "Critical"],
            default: "Low"
        },

        image: {
            type: String,
            default: ""
        },

        voice: {
            type: String,
            default: ""
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Assigned",
                "In Progress",
                "Resolved",
                "Rejected"
            ],
            default: "Pending"
        },

        timeline: [
            {
                status: String,
                message: String,
                date: {
                    type: Date,
                    default: Date.now
                }
            }
        ],

        adminRemark: {
            type: String,
            default: ""
        },

        assignedDepartment: {
            type: String,
            default: ""
        },

        assignedOfficer: {
            type: String,
            default: ""
        },

        assignedDate: {
            type: Date
        },

        createdAt: {
            type: Date,
            default: Date.now
        },

        updatedAt: {
            type: Date,
            default: Date.now
        }
    });


complaintSchema.plugin(mongoosePaginate);
module.exports = mongoose.model("Complaint", complaintSchema);