const foodpartnerModel= require('../models/foodpartner.model');
const jwt= require('jsonwebtoken');

// Food Partner Login
async function authfoodpartnermiddleware(req, res, next) {
    const token= req.cookies.token;
    if(!token){
        return res.status(401).json({
            message: "Unauthorized, please login"
        })
    }

    try{
        const decode =jwt.verify(token, process.env.jwt_secret)
        const foodpartner= await foodpartnerModel.findById(decode.Id);
        req.foodpartner= foodpartner
        next();

    } catch(err){
        return res.status(401).json({
            message: "Invalid token, please login"
        })  
    }
}

module.exports= {   
    authfoodpartnermiddleware
    
};
        
