import { Router } from 'express'
import { addBook, deleteBook, getAllBooks, getBookById, updateBook } from '../controllers/books.controller.js';
const router = Router();
// import books from './booksArr.js';


router.get('/', getAllBooks);

router.get('/:id', getBookById);

router.post('/', addBook);

// :id - יוצר משתנה בשם איי-די ששומר את הערך שנשלח ביו-אר-אל
router.put('/:id', updateBook);

router.delete('/:id', deleteBook);


export default router;