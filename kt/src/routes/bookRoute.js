import { Router } from "express";
import BookControllers from "../controllers/BookControllers.js";


const router = Router();

router.post("/create" , BookControllers.CreateBook )
router.get("/getBook", BookControllers.getBook)
router.post("/book", BookControllers.addBook)
router.patch("/book:id", BookControllers.patchBook)
router.put("/book:id", BookControllers.putBook)
router.delete("/book:id", BookControllers.deleteBook)

export default router;