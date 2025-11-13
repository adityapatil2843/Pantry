// src/utils/token.js
import jwt from "jsonwebtoken";

const SECRET =
  process.env.ACCESS_TOKEN_SECRET ||
  process.env.JWT_SECRET ||
  process.env.ORTGJNOJ ||
  "ORTGJNOJ";

const EXPIRY = process.env.ACCESS_TOKEN_EXPIRY || "1d";

export const generateToken = (payload) =>
  jwt.sign(payload, SECRET, { expiresIn: EXPIRY });

export const verifyToken = (token) => jwt.verify(token, SECRET);
