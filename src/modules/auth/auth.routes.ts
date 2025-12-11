import { Router } from "express";
import { authConrtoller } from "./auth.controller";



const router = Router();

//http://localhost:5000/auth/login
router.post("/login",authConrtoller.loginUser);

export const authRoutes = router;
