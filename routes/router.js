import { Router } from "express";
import booksRouter from "./books.js";
import usersRouter from "./users.js";

const router = Router();

router.use("/books",booksRouter);
router.use("/users",usersRouter);


export default router;