const express= require('express');
const router= express.Router();
const foodController= require('../controller/food.controller');
const authMiddleware= require('../middleware/auth.middleware');
const multer= require('multer');
/*post /api/food/*/

const upload= multer({
    storage: multer.memoryStorage()
})

router.post('/', authMiddleware.authfoodpartnermiddleware,
     upload.single("video"),
foodController.createFoodItem)

module.exports= router ;