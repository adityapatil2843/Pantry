// src/controllers/auth.controller.js
import bcrypt from "bcryptjs";
import User from "../models/user.model.js";
import { generateToken } from "../utils/token.js";
import cloudinary from "cloudinary";

// optional cloudinary config (only active if env vars provided)
if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET) {
  cloudinary.v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const SALT_ROUNDS = 10;

export const signUp = async (req, res) => {
  try {
    const { phoneNumber, email, name, userName, password, profileImage } = req.body;

    if (!name || !userName || !password) {
      return res.status(400).json({ error: "name, userName and password are required" });
    }

    if (password.length < 7) {
      return res.status(400).json({ error: "Password must be at least 7 characters" });
    }

    // check username
    const existing = await User.findOne({ userName });
    if (existing) return res.status(409).json({ error: "userName already taken" });

    // optional: check email uniqueness if provide
    if (email) {
      const emailTaken = await User.findOne({ email });
      if (emailTaken) return res.status(409).json({ error: "Email already used" });
    }

    let profileImageUrl = "";
    // If profileImage looks like base64 or file upload string, try Cloudinary if configured
    if (profileImage && profileImage.startsWith && profileImage.startsWith("data:") && cloudinary.v2.config().cloud_name) {
      const upload = await cloudinary.v2.uploader.upload(profileImage, {
        folder: "pantry/profiles",
      });
      profileImageUrl = upload.secure_url;
    } else if (profileImage) {
      // accept direct URL or empty
      profileImageUrl = profileImage;
    }

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({
      phoneNumber,
      email,
      name,
      userName,
      password: hashed,
      profileImage: profileImageUrl,
    });

    const token = generateToken({ id: user._id });

    // set cookie
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24, // 1 day
    });

    const userToReturn = {
      id: user._id,
      name: user.name,
      userName: user.userName,
      email: user.email,
      profileImage: user.profileImage,
    };

    return res.status(201).json({ message: "User created", user: userToReturn, token });
  } catch (err) {
    console.error("SignUp error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const signIn = async (req, res) => {
  try {
    const { identifier, password } = req.body; // identifier = userName or email
    if (!identifier || !password) return res.status(400).json({ error: "Missing credentials" });

    // find by userName OR email
    const user = await User.findOne({
      $or: [{ userName: identifier }, { email: identifier }],
    });

    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = generateToken({ id: user._id });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 1000 * 60 * 60 * 24,
    });

    const userToReturn = {
      id: user._id,
      name: user.name,
      userName: user.userName,
      email: user.email,
      profileImage: user.profileImage,
    };

    return res.json({ message: "Signed in", user: userToReturn, token });
  } catch (err) {
    console.error("SignIn error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const signOut = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
    return res.json({ message: "Signed out" });
  } catch (err) {
    console.error("SignOut error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const getCurrentUser = async (req, res) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Not authenticated" });
    const user = await User.findById(req.user.id).select("-password");
    res.status(200).json({ user });
  } catch (err) {
    console.error("getCurrentUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
