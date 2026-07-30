const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({

    service: "gmail",

    auth: {

        user: process.env.EMAIL_USER,

        pass: process.env.EMAIL_PASS

    }

});

exports.sendStatusMail = async (email, complaintId, status) => {

    await transporter.sendMail({

        from: process.env.EMAIL_USER,

        to: email,

        subject: "Complaint Status Updated",

        html: `
            <h2>Complaint Updated</h2>

            <p>Complaint ID : ${complaintId}</p>

            <p>New Status : <b>${status}</b></p>
        `

    });

};