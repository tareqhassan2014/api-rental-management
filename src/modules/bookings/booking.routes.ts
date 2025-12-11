import { Router } from "express";
import { bookingControllers } from "./booking.controller";

const router = Router();

router.post("/", bookingControllers.createBooking);
router.get("/", bookingControllers.getAllBookings);
router.get("/:id", bookingControllers.getBookingsByCustomer);
router.put("/:id", bookingControllers.updateBookingStatus);

export const bookingRoutes = router;
