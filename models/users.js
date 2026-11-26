import mongoose from 'mongoose';
import bcrypt, { genSalt } from 'bcryptjs';

const userSchema = new mongoose.Schema({
    name: String,
    email: {type :String ,unique:true},
    password : String,
    role :{
        type :String,
        enum :["user","admin"],
        default :"user"
    }
});

userSchema.pre('save' ,async function() {

    // if the user not changed the password
    if(!this.isModified('password')) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password ,salt)
    

});

// comparing passwords input password and the saved password

userSchema.methods.comparePassword = function(inputPassword) {

    return bcrypt.compare (inputPassword ,this.password)    
}


export default mongoose.model('User', userSchema);