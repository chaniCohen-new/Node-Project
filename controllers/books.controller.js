// // קבלת כל הספרים
// export const getAllBooks = (req, res) => {
//     res.json(books);
//   };

import Book from '../models/book.model.js'; //ייבוא המודל

// קבלת כל הספרים
export const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find(); // מחפש את כל הספרים במסד הנתונים
    res.json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// קבלת ספר לפי קוד
export const getBookById = async (req, res) => {
  const book = await Book.findById(req.params.id); // השתמש ב- findById
  if (!book) return res.status(404).send('ספר לא נמצא');
  res.json(book);
};

// // הוספת ספר
// export const addBook = (req, res) => {
//   const book = {
//     id: books.length + 1,
//     title: req.body.title,
//     author: req.body.author
//   };
//   books.push(book);
//   res.status(201).json(book);
// };

// הוספת ספר
export const addBook = async (req, res, next) => {
  try {
    console.log('add.......');

    const newP = new Book(req.body); // יצירת מסמך חדש "באוויר" שמתאים לסכמה

    // שמירת המסמך החדש באוסף מוצרים
    await newP.save();
    // בשורה זו האוביקט מכיל את הקוד האוטומטי

    return res.status(201).json(newP);
  } catch (error) {
    return next({ error, status: 400 });
  }
};
// export const addBook = async (req, res) => {
//   const book = new Book({
//     title: req.body.title,
//     author: req.body.author,
//     price: req.body.price, // אם יש גם מחיר
//     categories: req.body.categories // אם יש גם קטגוריות
//   });

//   try {
//     const savedBook = await book.save(); // שומר את הספר במסד הנתונים
//     res.status(201).json(savedBook);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };

// עדכון ספר
export const updateBook = async (req, res, next) => {
  try {
    const { id } = req.params; // + המרת מחרוזת למספר ע"י

    const book = await Book.findByIdAndUpdate(id, {
      $set: req.body, // הוספת/עדכון שדות מסוימים במסמך
    },
      {
        new: true, // החזרת מסמך מעודכן
        runValidators: true // הפעלת בדיקות תקינות
      });

    if (!book) { // לא מצא מוצר עם קוד כזה
      return next({
        error: new Error(`book ${id} not found!`),
        status: 404
      });
    }

    return res.json(book);
  } catch (error) {
    return next({
      error: error,
      status: 400
    });
  }
};

// מחיקת ספר
export const deleteBook = async (req, res) => {
  const id = req.params.id;

  try {
    const book = await Book.findByIdAndDelete(id);

    // עדיף לטפל קודם כל בשגיאות
    if (!book) {
      return next({
        error: new Error(`book ${id} not found!`),
        status: 404
      });
    }

    return res.status(204).json();
  } catch (error) {
    next({ error })
  }
};

