import { Request, RequestHandler, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import User from "../../models/user.model";

export const createUser = async (payload: any) => {
  try {
    const {
      username,
      email,
      password,
      role = "user",
      isActive = true,
      createdAt = new Date(),
      updatedAt = new Date(),
    } = payload;
    const user = await User.create({
      username,
      email,
      password,
      role,
      isActive: isActive !== undefined ? isActive : true,
      createdAt: createdAt ? new Date(createdAt) : new Date(),
      updatedAt: updatedAt ? new Date(updatedAt) : new Date(),
    });
    return user;
  } catch (err) {
    console.log(err);
    throw new Error("Internal server error");
  }
};

export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserById = async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    await user.update({ ...req.body, updatedAt: new Date() });
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    await user.update({ isActive: false, updatedAt: new Date() });
    res.status(200).json(user);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Internal server error" });
  }
};
