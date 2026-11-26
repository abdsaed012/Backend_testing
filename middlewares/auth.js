import jwt from 'jsonwebtoken';
import User from '../models/users.js'

export const protect = async (req,res ,next) =>{

    const token = req.headers.authorization?.split(" ")[1];
    if(!token) res.status(401).json({message : "Token doesnt exist"})
        
    try{

        const decode = jwt.verify(token,process.env.JWT_SECRET)
        // console.log("decoded ",decode)
        req.user = await User.findById(decode.id).select('-password');
        next();

    }catch(err){
        res.status(401).json({ message: "Token isnt valid or its expired"})
    }
    
        
}