import express from "express";
import { register,allRegister,registerId,updateId,deleteId} from "../controllers/userController.js";
const router = express.Router();

router.post("/register",register)
router.get("/get/:id",registerId)
router.get("/all",allRegister)
router.put("/update/:id",updateId)
router.delete("/delete/:id",deleteId)

export default router