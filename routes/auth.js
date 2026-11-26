import express from 'express'
import { login, register } from '../controllers/auth.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validateZod.js';
import { createUserSchema } from '../Schemas/userSchema.js';
const router = express.Router();

router.post('/register' ,validate(createUserSchema),register)
router.post('/login' ,login)

router.get('/profile',protect ,(req,res) =>{
    console.log("User info" ,req.user)
    
    res.send("protected route")
})

export default router;