import User from '../models/users.js';
import { generateTokens } from '../utils/generateTokens.js';


// Registering user

export const register = async (req,res,next )=>{

    let {name ,password ,email,role} = req.body;

    try{

        email = email.toLowerCase();

        // check if the user exist with email 
        const exists = await User.findOne({email });
        if(exists) return res.status(400).send ({message : 'Email is already in use'});

        // if not exist create 
        const user = await User.create({name ,password ,email ,role });
        const token = generateTokens(user._id);
        res.status(201).json({token})


    }catch(err){
        console.log("error " ,err)
        next(err)
    }

}

// login 

export const login = async (req,res,next )=>{

        let {name ,password,email ,role} = req.body;

        try {

            email = email.toLowerCase();
            const user = await User.findOne({email})

            if(!user || !(await user.comparePassword(password))) 
                return res.status(401).json({message :"Email or password is wrong "})

            const token = generateTokens(user._id);
            res.json({token})
        }catch(err){
            next(err)
        }
}