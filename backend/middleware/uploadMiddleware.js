const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ================================
// FOLDERS
// ================================

const profileDir = path.join(
    __dirname,
    "..",
    "uploads",
    "profiles"
);

const resumeDir = path.join(
    __dirname,
    "..",
    "uploads",
    "resumes"
);

// Create folders automatically
if (!fs.existsSync(profileDir)) {
    fs.mkdirSync(profileDir, {
        recursive: true
    });
}

if (!fs.existsSync(resumeDir)) {
    fs.mkdirSync(resumeDir, {
        recursive: true
    });
}


// ================================
// STORAGE
// ================================

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        if (file.fieldname === "photo") {
            cb(null, profileDir);
        }

        else if (file.fieldname === "resume") {
            cb(null, resumeDir);
        }

        else {
            cb(
                new Error("Invalid upload field"),
                null
            );
        }
    },


    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname);

        cb(null, uniqueName);
    }

});


// ================================
// FILE FILTER
// ================================

const fileFilter = (req, file, cb) => {

    // Profile Photo
    if (file.fieldname === "photo") {

        const allowedImages = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (allowedImages.includes(file.mimetype)) {
            return cb(null, true);
        }

        return cb(
            new Error(
                "Only JPG, PNG and WEBP images are allowed"
            ),
            false
        );
    }


    // Resume
    if (file.fieldname === "resume") {

        const allowedResume = [
            "application/pdf",
            "application/msword",
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ];

        if (allowedResume.includes(file.mimetype)) {
            return cb(null, true);
        }

        return cb(
            new Error(
                "Only PDF, DOC and DOCX resumes are allowed"
            ),
            false
        );
    }


    cb(
        new Error("Invalid file field"),
        false
    );
};


// ================================
// MULTER
// ================================

const upload = multer({

    storage,

    fileFilter,

    limits: {
        fileSize: 5 * 1024 * 1024
    }

});


// ================================
// EXPORT
// ================================

module.exports = upload;