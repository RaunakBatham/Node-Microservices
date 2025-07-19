import express from "express";
import axios from "axios";
import { login, me, logout } from "./module";
import { authenticate } from "../../utils/auth-app";

const router = express.Router();

router.post("/login", login);
router.get("/me", authenticate, me);
router.post("/logout", authenticate, logout);

const SCOPE = encodeURIComponent("openid email profile");

router.get("/google", (req, res) => {
  const authUrl =
    `https://accounts.google.com/o/oauth2/v2/auth` +
    `?client_id=${process.env.GOOGLE_CLIENT_ID}` +
    `&redirect_uri=${process.env.GOOGLE_REDIRECT_URI}` +
    `&response_type=code` +
    `&scope=${SCOPE}` +
    `&access_type=offline`;

  res.redirect(authUrl);
});

router.get("/google/callback", async (req: any, res: any) => {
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

    const user = userInfoResponse.data;
    console.log("Google User:", user);

    // Here you can create user in DB, start session, issue your own JWT, etc.
    res.send(`Hello, ${user.name}`);
  } catch (err: any) {
    console.error("Google login error:", err.response?.data || err.message);
    res.status(500).send("Authentication Failed");
  }
});

export default router;
