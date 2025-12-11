import { Request, Response } from "express";
import { bookingServices } from "./booking.service";

const createBooking = async (req: Request, res: Response) => {
  try {
    const booking = await bookingServices.createBooking(req.body);
    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: booking,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: "Booking creation failed",
      error: err.message,
    });
  }
};

// Get All Bookings
const getAllBookings = async (_req: Request, res: Response) => {
  try {
    const bookings = await bookingServices.getAllBookings();
    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: bookings,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: "Failed to get bookings",
      error: err.message,
    });
  }
};

// Get Bookings By Customer
const getBookingsByCustomer = async (req: Request, res: Response) => {
  try {
    const { customer_id } = req.params;
    const bookings = await bookingServices.getBookingsByCustomer(
      Number(customer_id)
    );

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      data: bookings,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: "Failed to get customer bookings",
      error: err.message,
    });
  }
};

// Update Booking Status
const updateBookingStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const booking = await bookingServices.updateBookingStatus(
      Number(id),
      status
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Booking status updated successfully",
      data: booking,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: "Failed to update booking status",
      error: err.message,
    });
  }
};

export const bookingControllers = {
  createBooking,
  getAllBookings,
  getBookingsByCustomer,
  updateBookingStatus,
};
