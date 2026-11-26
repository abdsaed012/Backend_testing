import jwt from "jsonwebtoken";

const jwt_secret = process.env.JWT_SECRET;

export const generateTokens = (userId) =>{

    return jwt.sign({id : userId } ,jwt_secret ,{expiresIn :"7d"})
}