import { Router  } from "express";
import { register, login } from "../controllers/user.controller.js";

const router = Router();
router.post('/login', login);
router.post('/', register);
// router.get('/', getAllUsers);
// router.get('/:id', getUserkById);

export default router;
