import jwt from "jsonwebtoken"; // ייבוא


export const auth = (req, res, next) => {
    try {
        const { authorization } = req.headers;
        const [, token] = authorization.split(' '); // זהה לשורות הנל

        const secretKey = process.env.JWT_SECRET ?? 'SecretKey';
        const currentUser = jwt.verify(token, secretKey);

        req.myUser = currentUser;
        next();
    } catch (error) {
        return next({ error: new Error('authorization failed'), status: 403 }); // Unauthorized - אין הרשאות

    }
};