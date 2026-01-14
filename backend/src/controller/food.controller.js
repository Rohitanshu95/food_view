const foodItemModel= require('../models/fooditem.model');
const storageService= require('../services/storage.service');
const {v4: uuidv4 }= require('uuid')


async function createFoodItem(req, res) {
    try {
        console.log(req.foodpartner)
        console.log(req.body)
        console.log(req.file)

        const fileName = uuidv4() + '-' + req.file.originalname;
        const fileuploadResult = await storageService.uploadfile(req.file.buffer, fileName);
        console.log(fileuploadResult)
        res.status(200).json({
            message: "File uploaded successfully",
            uploadResult: fileuploadResult
        });
    } catch (error) {
        console.error("Error uploading file:", error);
        res.status(500).json({
            message: "Failed to upload file",
            error: error.message
        });
    }
}
 
module.exports= {
    createFoodItem
}; 