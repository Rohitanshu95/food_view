const userModel= require('../models/user.model');
const foodPartnerModel= require('../models/foodpartner.model');
const bcrypt= require('bcryptjs');
const jwt= require('jsonwebtoken');

// User Registration
async function registerUser(req, res){
    const {fullName, email, password}= req.body;
    const isUserAlreadyExist= await userModel.findOne({email
    })
    if(isUserAlreadyExist){
        return res.status(400).json({
            message: "User already exists, please login"
        })
    }
    const hashedPassword= await bcrypt.hash(password, 10);
    const User= await userModel.create({
        fullName,
        email,
        password: hashedPassword
    });
    const token=jwt.sign({
        Id: User._id,

    },process.env.jwt_secret)
    res.cookie("token", token)
    res.status(201).json({
        message: "User registered successfully",
        user:{
            _id: User._id,
            fullName: User.fullName,
            email: User.email

        } 
    })

 
}

async function loginUser(req,res) {
    const {email, password}= req.body;
    const user= await userModel.findOne({
        email
    })
    if(!user){
        return res.status(404).json({
            message: "User not found, please register"
        })
    }
    const isPasswordValid= await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid password"
        })
    }
    const token=jwt.sign({
        Id: user._id,
    },process.env.jwt_secret)
    res.cookie("token", token)
    res.status(200).json({
        message: "User logged in successfully",
        user:{
            _id: user._id,
            fullName: user.fullName,
            email: user.email
        }
    })

}   

function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully"
    });
}


// Food Partner Registration
async function resisterFoodpartner(req, res) {
    const {name, email, password}= req.body;
    const isFoodPartnerExist= await foodPartnerModel.findOne({email
    })  
    if(isFoodPartnerExist){
        return res.status(400).json({
            message: "Food Partner already exists, please login"
        })
    }   
    const hashedPassword= await bcrypt.hash(password, 10);
    const FoodPartner= await foodPartnerModel.create({
        name,
        email,  
        password: hashedPassword
    });
    const token=jwt.sign({
        Id: FoodPartner._id,
    },process.env.jwt_secret)
    res.cookie("token", token)
    res.status(201).json({
        message: "Food Partner registered successfully",
        foodPartner:{
            _id: FoodPartner._id,
            name: FoodPartner.name,
            email: FoodPartner.email
        } 
    })  
}

async function loginFoodpartner(req,res) {
    const {email, password}= req.body;
    console.log(req.body)
    const foodPartner= await foodPartnerModel.findOne({ 
        email
    })  

    if(!foodPartner){
        return res.status(404).json({
            message: "Food Partner not found, please register"
        })
    }
    const isPasswordValid= await bcrypt.compare(password, foodPartner.password);
    if(!isPasswordValid){
        return res.status(400).json({
            message: "Invalid password"
        })
    }
    const token=jwt.sign({
        Id: foodPartner._id,
    },process.env.jwt_secret)   
    res.cookie("token", token)
    res.status(200).json({
        message: "Food Partner logged in successfully",
        foodPartner:{   
            _id: foodPartner._id,
            name: foodPartner.name,
            email: foodPartner.email
        }
    })  
}

function logoutFoodpartner(req, res) {
    res.clearCookie("token");
    res.status(200).json({
        message: "Food Partner logged out successfully"
    });
}



module.exports= {
    registerUser,
    loginUser,
    logoutUser,
    resisterFoodpartner,
    loginFoodpartner,
    logoutFoodpartner
    
}