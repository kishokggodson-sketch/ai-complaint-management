const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        if (file.fieldname === "image") {

            cb(null, "public/uploads/complaint-images");

        } else if (file.fieldname === "voice") {

            cb(null, "public/uploads/complaint-voice");

        }

    },

    filename: (req, file, cb) => {

        const filename =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1000000) +
            path.extname(file.originalname);

        cb(null, filename);

    }

});

const fileFilter = (req, file, cb) => {

    if (file.fieldname === "image") {

        const allowed = /jpg|jpeg|png|webp/;

        const ext = allowed.test(
            path.extname(file.originalname).toLowerCase()
        );

        if (ext) {

            return cb(null, true);

        }

        return cb(new Error("Invalid Image"));

    }

    if (file.fieldname === "voice") {

        const allowed = /mp3|wav|ogg|m4a/;

        const ext = allowed.test(
            path.extname(file.originalname).toLowerCase()
        );

        if (ext) {

            return cb(null, true);

        }

        return cb(new Error("Invalid Audio"));

    }

};

const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 100 * 1024 * 1024

    }

});

module.exports = upload;
