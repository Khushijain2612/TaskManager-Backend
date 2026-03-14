const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const registerUser= async(req, res)=>{
    const {name, email, password }= req.body;
    if(!name|| !email || !password){
        return res.status(400).json({message: "All Fields are Required"});
    }
    const existingUser = await User.findOne({email:email});
    if(existingUser){
        return res.status(400).json({message: "user already exists"});
    }
    
    const hashedPassword= await bcrypt.hash(password, 10);
    const user= await User.create({
        name,
        email,
        password: hashedPassword
    
    });
    res.status(201).json({
        _id: user._id,
        name: user.name,
        email: user.email
    });
};

const loginUser= async(req, res)=>{
    const { email, password} = req.body;
    if(!email || !password){
        return res.send(400).json({message: "All the Fields Are Required"});
    }
    const userExists = await User.findOne({email:email});
    if(!userExists){
        return res.status(400).json({message:"User doesn,t exists"});
    }

    const isPasswordCorrect = await bcrypt.compare(password, userExists.password);
    if(!isPasswordCorrect){
    return res.status(401).json({message: "Invalid credentials"});
    }
    const token = jwt.sign({ id: userExists._id}, process.env.JWT_SECRET, { expiresIn: '1d'});
    res.status(200).json({
        _id: userExists._id,
        name: userExists.name,
        email: userExists.email,
        token: token
    });

}

module.exports= {registerUser, loginUser};