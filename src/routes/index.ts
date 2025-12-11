import { Router, Request, Response } from "express";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  res.send("Home route working!");
});

router.get("/test-error", (req, res) => {
  throw new Error("Manual test error from /test-error route!");
});

export default router;
