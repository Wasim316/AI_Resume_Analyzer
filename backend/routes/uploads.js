const express = require('express');
const {uploadController} = require('../controllers/uploadController');
const uploadRoute = express.Router();
const upload = require('../middlewares/multer.js');
const analyze = require('../controllers/analyzeController.js');

uploadRoute.post('/uploadFile',upload.single("file"),uploadController)
uploadRoute.post('/analyze',analyze)

module.exports = uploadRoute;