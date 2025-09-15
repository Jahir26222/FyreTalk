import { generateToken } from "../lib/utils.js";
import User from "../models/User.js"
import bcrypt from "bcryptjs" 

export const signup = async (req,res)=>{
    try {
        
   
    const {FullName, email, password} = req.body

    if(!FullName || !email || !password){
        return res.status(400).json({message:"All fields are required"})
    }

    if(password.length <6){
        return res.status(400).json({message:"password length must be at least 6 character"})
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        return res.status(400).json({message:"Invalid Email format"})
    }

    const user = await User.findOne({email});
    if(user){
        return res.status(400).json({message:"Email already Exists"})
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password,salt);


    const newUser = new User({
        FullName,
        email,
        password:hashedPassword
    })

    if(newUser){
       generateToken(newUser._id , res);
       await newUser.save();

       res.status(201).json({
        _id:newUser._id,
        FullName:newUser.FullName,
        email:newUser.email,
        profilePic:newUser.profilePic,
       });
    }else{
       res.status(400).json({message:"Invalid User data"})
    }
     } catch (error) {
        console.log("Error in SignUp Controller : ", error);
    }
};

export const login = async (req,res)=>{
    res.send("login EndPoint");
}

export const logout = async (req,res)=>{
    res.send("Logout EndPoint");
}