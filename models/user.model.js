import mongoose, { model, Schema, SchemaTypes } from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 4
    },
    registrationDate: {
        type: Date,
        default: Date.now
    }
});

userSchema.pre('save', async function () {

    const salt = await bcrypt.genSalt(12);
    const hash = await bcrypt.hash(this.password, salt); // הצפנת הסיסמא

    this.password = hash;
});

export const generateToken = (fullUser) => {
    const payload = {
        userId: fullUser._id,
        role: fullUser.role,
    };
    const secretKey = process.env.JWT_SECRET ?? 'SecretKey';
    console.log(secretKey);

    // יצירת הטוקן
    const token = jwt.sign(payload, secretKey, { expiresIn: '5m' }) 
    return token;
};

// // פונקציה ליצירת טוקן
// export const generateToken = (user) => {
//     const token = jwt.sign({
//         userId: user._id,
//         role: user.role,
//     }, 'mySecret4537', { expiresIn: '5m' });

//     return token;
// }

const User = mongoose.model('users', userSchema);
export default User;
