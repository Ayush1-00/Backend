import user from "../model/user.js"
import mongoose from "mongoose";
export const  getAllUser = async (req, res) => {
  try {
    const allUsers = await user.find({});
    return res.status(200).json(allUsers);
  } catch (err) {
    return res.status(500).json({ message: "Error fetching users", error: err.message });
  }
}

export const getUserByID=async (req, res) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID format" });
  }

  try {
    const foundUser = await user.findById(id);
    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json(foundUser);
  } catch (err) {
    return res.status(500).json({ message: "Error fetching user", error: err.message });
  }
}

export const createUser= async (req, res) => {
  const { Name, email, password } = req.body;

  if (!Name || !email || !password) {
    return res.status(400).json({ message: "Please fill all fields" });
  }

  try {
    const newUser = await user.create({ Name, email, password });
    return res.status(201).json({ message: "User created", user: newUser });
  } catch (err) {
    return res.status(500).json({ message: "Error creating user", error: err.message });
  }
}

export const updateUser=async (req, res) => {
  const id = req.params.id;
  const { Name, email, password } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID format" });
  }

  try {
    const updatedUser = await user.findByIdAndUpdate(
      id,
      { Name, email, password },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User updated", user: updatedUser });
  } catch (err) {
    return res.status(500).json({ message: "Error updating user", error: err.message });
  }
}

export const deleteUser =async (req, res) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid user ID format" });
  }

  try {
    const deletedUser = await user.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({ message: "User deleted", user: deletedUser });
  } catch (err) {
    return res.status(500).json({ message: "Error deleting user", error: err.message });
  }
}