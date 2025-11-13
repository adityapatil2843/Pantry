// src/controllers/user.controller.js
import User from "../models/user.model.js";
import cloudinary from "cloudinary";
import bcrypt from "bcryptjs";

// Cloudinary config assumed to be set in auth controller / app start if env provided

export const getMe = async (req, res) => {
  try {
    const user = req.user; // from requireAuth
    return res.json({ user });
  } catch (err) {
    console.error("getMe error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { name, profileImage } = req.body;
    const user = req.user;

    if (profileImage && profileImage.startsWith && profileImage.startsWith("data:") && cloudinary.v2.config().cloud_name) {
      const upload = await cloudinary.v2.uploader.upload(profileImage, {
        folder: "pantry/profiles",
      });
      user.profileImage = upload.secure_url;
    } else if (profileImage) {
      user.profileImage = profileImage;
    }

    if (name) user.name = name;

    await user.save();

    return res.json({ message: "Profile updated", user });
  } catch (err) {
    console.error("updateProfile error:", err);
    return res.status(500).json({ error: "Server error" });
  }
};
