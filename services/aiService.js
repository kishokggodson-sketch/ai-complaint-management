// services/aiService.js

// Predict Complaint Category
function predictCategory(text) {

    text = text.toLowerCase();

    if (
        text.includes("water") ||
        text.includes("pipe") ||
        text.includes("drinking water") ||
        text.includes("leak")
    ) {
        return "Water";
    }

    if (
        text.includes("road") ||
        text.includes("street") ||
        text.includes("pothole") ||
        text.includes("bridge")
    ) {
        return "Road";
    }

    if (
        text.includes("electric") ||
        text.includes("power") ||
        text.includes("transformer") ||
        text.includes("current")
    ) {
        return "Electricity";
    }

    if (
        text.includes("garbage") ||
        text.includes("waste") ||
        text.includes("dustbin") ||
        text.includes("clean")
    ) {
        return "Garbage";
    }

    if (
        text.includes("internet") ||
        text.includes("wifi") ||
        text.includes("network")
    ) {
        return "Internet";
    }

    return "Others";
}

// Predict Complaint Priority
function predictPriority(text) {

    text = text.toLowerCase();

    if (
        text.includes("death") ||
        text.includes("fire") ||
        text.includes("explosion") ||
        text.includes("critical")
    ) {
        return "Critical";
    }

    if (
        text.includes("urgent") ||
        text.includes("danger") ||
        text.includes("accident") ||
        text.includes("emergency")
    ) {
        return "High";
    }

    if (
        text.includes("soon") ||
        text.includes("problem") ||
        text.includes("issue")
    ) {
        return "Medium";
    }

    return "Low";
}

module.exports = {
    predictCategory,
    predictPriority
};