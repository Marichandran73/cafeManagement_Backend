import express from "express";
import { register, login, GetUserDetails, deleteUserDetail, GetUser, UpdateUser } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get('/getUser',GetUserDetails)
router.delete('/deleteUser/:id',deleteUserDetail)
router.get('/getUserById/:id',GetUser)
router.put('/UpdateUser/:id',UpdateUser)

export default router;
