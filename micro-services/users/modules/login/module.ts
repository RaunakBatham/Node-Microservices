import axios from "axios";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import User from "../../models/user.model";
import { createUser } from "../users/module";

const JWT_SECRET = process.env.JWT_SECRET || "secret";

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email, isActive: true } });
    if (!user || user.get("password") !== password) {
      res.status(401).json({ message: "Invalid credentials" });
      return;
    }
    const token = jwt.sign(
      { id: user.get("id"), email: user.get("email") },
      JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.status(200).json({ token });
  } catch (err) {
    console.log("Login error:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const me = async (req: Request, res: Response): Promise<void> => {
  try {
    // @ts-ignore
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
    const user = await User.findByPk(userId);
    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }
    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = async (req: Request, res: Response): Promise<void> => {
  res.status(200).json({ message: "Logout successful" });
};

export const googleRedirect = async (
  req: Request,
  res: Response
): Promise<void> => {
  const SCOPE = encodeURIComponent("openid email profile");
  const authUrl =
    `https://accounts.google.com/o/oauth2/v2/auth` +
    `?client_id=${process.env.GOOGLE_CLIENT_ID}` +
    `&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}` +
    `&response_type=code` +
    `&scope=${SCOPE}` +
    `&access_type=offline`;

  res.redirect(authUrl);
};

export const googleCallback = async (req: any, res: any) => {
  const code = req.query.code as string;

  if (!code) {
    return res.status(400).send("No code provided");
  }

  try {
    const tokenResponse = await axios.post(
      "https://oauth2.googleapis.com/token",
      {
        code,
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: "authorization_code",
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const { id_token, access_token } = tokenResponse.data;

    // Use access_token or id_token to fetch user info
    const userInfoResponse = await axios.get(
      "https://www.googleapis.com/oauth2/v3/userinfo",
      {
        headers: {
          Authorization: `Bearer ${access_token}`,
        },
      }
    );

    const googleUser = userInfoResponse.data;
    console.log("Google User:", googleUser);

    // Here you can create user in DB, start session, issue your own JWT, etc.
    // res.send(`Hello, ${googleUser.name}`);

    const user = await User.findOne({
      where: { email: googleUser.email, isActive: true },
    });
    if (!user) {
      // If user doesn't exist, create a new one
      const newUser = await createUser({
        username: googleUser.name.replace(/\s+/g, ""), // Remove spaces for username
        email: googleUser.email,
        password: googleUser.sub, // Use Google ID as password for simplicity
        role: "user",
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      res.status(201).json({ message: "User created", user: newUser });
    } else {
      // If user exists, just log them in
      const token = jwt.sign(
        { id: user.get("id"), email: user.get("email") },
        JWT_SECRET,
        { expiresIn: "1h" }
      );
      res.status(200).json({ token });
    }
  } catch (err: any) {
    console.error("Google login error:", err.response?.data || err.message);
    res.status(500).send("Authentication Failed");
  }
};
