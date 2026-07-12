const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const app = express();
app.use(cors());

const fileDetector = require('./utils/fileDetector');
const parser = require('./utils/parser')

const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf' || file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.originalname.endsWith('.docx')) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF and DOCX files are allowed!'), false);
    }
  }
});

app.post('/upload', upload.any(), async (req, res) => {
  if (req.files && req.files.length > 0) {
    req.file = req.files[0];
  }
  if (!req.file) {
    return res.status(400).send({ message: 'Please upload a valid file' });
  }
  const file_path = req.file.path;
  if (req.file.fieldname === "pdf") {
    const format = await fileDetector(file_path)
    if (format === "pdf") {
      console.log("PDF file Detected")
      const parsedContent = await parser(file_path, format)
      console.log(parsedContent)
    }
  }
  else if (req.file.fieldname === "docx") {
    const format = await fileDetector(file_path)
    if (format === "docx") {
      console.log("DOCX file Detected")
      const parsedContent = await parser(file_path, format)
      console.log(parsedContent)
    }
  }
  res.send({ message: 'File uploaded successfully', file: req.file });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
