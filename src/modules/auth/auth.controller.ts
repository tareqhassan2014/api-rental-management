import { Request, Response } from "express";
import { authServices } from "./auth.service";

const loginUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    // 1) check empty inputs
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required!",
      });
    }
    // 2) authenticate user
    const result = await authServices.loginUser(email, password);

    // 3) email not found
    if (result === null) {
      return res.status(404).json({
        success: false,
        message: "User not found!",
      });
    }
    // 4) password mismatch
    if (result === false) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password!",
      });
    }

    res.status(200).json({
      success: true,
      message: "Login successfull!.",
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: "Failed to log in!",
      error: err.message,
    });
  }
};
export const authConrtoller = {
  loginUser,
};
