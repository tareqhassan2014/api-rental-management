import express from "express";
import { userRoutes } from "./modules/users/user.routes";
import router from "./routes";
import { initDB } from "./config/db";
import { vehicleRoutes } from "./modules/vehicles/vehicle.routes";
import { bookingRoutes } from "./modules/bookings/booking.routes";
import { authRoutes } from "./modules/auth/auth.routes";
const app = express();
app.use(express.json());

initDB();
app.use("/", router);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/vehicles", vehicleRoutes);
app.use("/api/v1/bookings", bookingRoutes);
app.use("/auth", authRoutes);
export default app;
