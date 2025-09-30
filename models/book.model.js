import mongoose, { model, Schema, SchemaTypes } from "mongoose";

// הגדרת הסכמה עבור סופר
const authorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true }
});

const bookSchema = new mongoose.Schema({
    title: { type: String, required: true },
    price: { type: Number, required: true },
    categories: { type: [String] },
    author: { type: authorSchema }
});

// יצירת המודל
const Book = mongoose.model("books", bookSchema);

// ייצוא המודל
export default Book;