import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "./module";

const router = express.Router();

router.post("/", async (req, res) => {
  const user = await createUser(req.body);
  res.status(201).json(user);
});
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;
