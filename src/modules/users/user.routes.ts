import { Router } from "express";
import { userControllers } from "./user.controller";
import auth from "../../middlewares/auth";
const router = Router();

router.post("/", userControllers.createUser);

router.get("/", auth("admin"), userControllers.getAllUsers);
router.get("/:id", auth("admin"), userControllers.getUserById);
router.put("/:id", auth("admin"), userControllers.updateUser);
router.delete("/:id", auth("admin"), userControllers.deleteUser);

export const userRoutes = router;
