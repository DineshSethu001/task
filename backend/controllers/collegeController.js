const College = require("../models/College");

exports.registerCollege = async (req, res) => {
  try {
    const {
      collegeName,
      location,
      contactName,
      email,
      phone,
      totalStudents,
      departmentCounts,
    } = req.body;

    if (
      !collegeName ||
      !location ||
      !contactName ||
      !email ||
      !phone ||
      !totalStudents ||
      !departmentCounts ||
      !req.file
    ) {
      return res.status(400).json({ message: "All fields are mandatory" });
    }

    const newCollege = new College({
      collegeName,
      location,
      contactName,
      email,
      phone,
      totalStudents,
      departmentCounts,
      fileName: req.file.originalname,
    });

    await newCollege.save();

    res.status(201).json({
      message: "College registration submitted successfully.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
