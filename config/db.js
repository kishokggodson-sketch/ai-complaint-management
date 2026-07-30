const mongoose = require("mongoose");

const connectDB = async () => {
    try {

        const conn = await mongoose.connect(process.env.MONGODB_URI);

        console.log("------------------------------------");
        console.log("MongoDB Connected");
        console.log("Database :", conn.connection.name);
        console.log("Host     :", conn.connection.host);
        console.log("------------------------------------");

    } catch (error) {

        console.log("Database Connection Error");
        console.log(error.message);

        process.exit(1);
    }
};

module.exports = connectDB;