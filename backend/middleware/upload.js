const multer = require("multer");

const storage = multer.memoryStorage(); // For now, we only keep file in memory

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ];
    if (allowedTypes.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Only Excel files are allowed"));
  },
});

module.exports = upload;
