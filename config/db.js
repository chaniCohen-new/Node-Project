import mongoose from "mongoose";

// התחברות למסד הנתונים
export const connectDB = async () => {
    const MONGO_URI = "mongodb://localhost:27017/library"; // שם מסד נתונים אחד

    try {
        // התחברות למסד הנתונים
        await mongoose.connect(MONGO_URI);
        console.log(`mongodb connected successfully to ${MONGO_URI}`);
    } catch (error) {
        console.error(error.message);
    }
};
