import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const requireAuth = (req, res, next) => {
  const authHeader = req.headers.authorizatin;
  if (!authHeader) return res.status(401).json({ message: `please login` });
  const token = authHeader.split(" ")[1];
  try {
    const payLoad = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payLoad.userId;
    next();
  } catch {
    return res.status(401).json({ message: `invail token` });
  }
};
