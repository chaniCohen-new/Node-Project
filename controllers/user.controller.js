import User, { generateToken } from "../models/user.model.js";
import bcrypt from 'bcryptjs';

// התחברות - משתמש קיים
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        // const user = await User.findOne({ email: email });
        const user = await User.findOne({ email });

        if (user) {
            const isValid = await bcrypt.compare(password, user.password);
            if (isValid) {
                const token = generateToken(user);

                return res.json({ token: token, username: user.username });
            }
        }

        return next({ error: { message: 'login failed' }, status: 404 });
    } catch (error) {
        return next({ error: { message: error.message }, status: 404 });
    }
};
// הרשמה - משתמש חדש
export const register = async (req, res, next) => {
    try {
        const user = new User(req.body);

        await user.save(); // יצפין סיסמא
        res.status(201).json(user);
    } catch (error) {
        return next({ error, status: 400 });
    }
};
// export const getAllUsers = async (req, res) => {
//     try {
//       const users = await User.find();
//       res.json(users);
//     } catch (error) {
//       res.status(500).json({ message: error.message });
//     }
//   };

//   export const getUserkById = async (req, res) => {
//     const user = await User.findById(req.params.id); // השתמש ב- findById
//     if (!user) return res.status(404).send('ספר לא נמצא');
//     res.json(user);
//   };