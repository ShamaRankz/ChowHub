const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../Model/UserModel');


//create a new user
const createUser = async (req, res) => {
 try{
    const {username, email, password, phone, gender} = req.body;

    const existing = await userModel.findOne({email});
    if (existing) {
        return res.status(400).json({message: 'User already exists'});
    }

    const phoneExists = await userModel.findOne({phone});
    if(phoneExists) {
        return res.status(400).json({message: 'Phone number already exists'});
    }
    //hash password
    const hashedPassword = await bcrypt.hash(password, );

    //create user
    const user = new userModel({username, email, password: hashedPassword, phone, gender});
    await user.save();

    return res.status(201).json({message: 'User created successfully', user});
     
   } catch(error) {
       return res.status(500).json({message: 'Error creating user: ' + error.message});
   } 
};

//login user
const loginUser = async (req, res) => {
    try {
        const {email, password} = req.body;

        const user = await userModel.findOne({email});
        if (!user) {
            return res.status(400).json({message: 'Invalid credentials'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)  {
            return res.status(400).json({message: 'Invalid credentials'});
        }

        //jwt
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: '1h'});
        return res.status(200).json({message: 'Login successful', token, user});
    } catch(error) {
        return res.status(500).json({message: 'Error logging in: ' + error.message});
    }
};



module.exports = {
    createUser,
    loginUser
};
   
