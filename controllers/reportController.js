const PDFDocument = require("pdfkit");

const Complaint = require("../models/Complaint");

exports.downloadPDF = async (req, res) => {

    const complaints = await Complaint.find();

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    res.setHeader(
        "Content-Disposition",
        "attachment; filename=complaints.pdf"
    );

    doc.pipe(res);

    doc.fontSize(20).text("Complaint Report");

    doc.moveDown();

    complaints.forEach(c => {

        doc.text(

            `${c.complaintId} | ${c.title} | ${c.status}`

        );

    });

    doc.end();

};

const ExcelJS = require("exceljs");

exports.downloadExcel = async (req, res) => {

    const workbook = new ExcelJS.Workbook();

    const sheet = workbook.addWorksheet("Complaints");

    sheet.columns = [

        { header: "ID", key: "id" },

        { header: "Title", key: "title" },

        { header: "Status", key: "status" }

    ];

    const complaints = await Complaint.find();

    complaints.forEach(c => {

        sheet.addRow({

            id: c.complaintId,

            title: c.title,

            status: c.status

        });

    });

    res.setHeader(

        "Content-Type",

        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"

    );

    await workbook.xlsx.write(res);

    res.end();

};