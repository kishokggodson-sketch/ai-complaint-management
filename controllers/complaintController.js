const Complaint = require("../models/Complaint");
const aiService = require("../services/aiService");
const speechService = require("../services/speechToText");


// Generate Complaint ID
function generateComplaintId() {
    return "CMP" + Date.now();
}

// Show Complaint Form
exports.showComplaintForm = (req, res) => {
    res.render("complaint/create", {
        title: "Submit Complaint",
        user: req.session.user
    });
};

// Submit Complaint
exports.submitComplaint = async (req, res) => {

    try {

        const { title, description } = req.body;

        let image = "";
        let voice = "";

        if (req.files && req.files.image) {
            image = req.files.image[0].filename;
        }

        if (req.files && req.files.voice) {
            voice = req.files.voice[0].filename;
        }

        // AI Prediction
        let voiceText = "";

        if (voice) {

            voiceText = await speechService.convertVoiceToText(voice);

        }

        const fullText =
            title +
            " " +
            description +
            " " +
            voiceText;

        const category = aiService.predictCategory(fullText);

        const priority = aiService.predictPriority(fullText);

        const complaint = new Complaint({

            complaintId: generateComplaintId(),

            user: req.session.user.id,

            title,

            description,

            category,

            priority,

            image,

            voice,

            voiceText

        });

        await complaint.save();

        res.redirect("/complaints");

    } catch (error) {
        console.error(error);
        res.status(500).send("Error submitting complaint.");
    }
};

// View My Complaints
exports.myComplaints = async (req, res) => {
    try {
        const complaints = await Complaint.find({
            user: req.session.user.id
        }).sort({
            createdAt: -1
        });

        res.render("complaint/myComplaints", {
            title: "My Complaints",
            complaints,
            user: req.session.user
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading complaints.");
    }
};

// Complaint Details
exports.complaintDetails = async (req, res) => {
    try {

        const complaint = await Complaint.findOne({
            _id: req.params.id,
            user: req.session.user.id
        });

        if (!complaint) {
            return res.status(404).send("Complaint not found.");
        }

        res.render("complaint/details", {
            title: "Complaint Details",
            complaint,
            user: req.session.user
        });

    } catch (error) {
        console.error(error);
        res.status(500).send("Error loading complaint.");
    }
};