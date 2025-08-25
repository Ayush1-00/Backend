import express from "express";
const router =  express.Router();
import {getAllUser,getUserByID,createUser,updateUser,deleteUser} from "../controller/userController.js"

router.get("/", getAllUser);

// Get user by ID
router.get("/:id", getUserByID);

// Create new user
router.post("/", createUser);

// Update user
router.put("/:id", updateUser);

// Delete user
router.delete("/:id",deleteUser );

export default router;