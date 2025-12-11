import { pool } from "../../config/db";

export interface IBooking {
  customer_id: number;
  vehicle_id: number;
  rent_start_date: string;
  rent_end_date: string;
  total_price?: number;
  status?: "active" | "completed" | "cancelled";
}

const createBooking = async (payload: IBooking) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  // Check vehicle availability
  const result = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1 AND available_status = true`,
    [vehicle_id]
  );
  console.log("Vehicle Result: ", result.rows);
  const vehicle = result.rows[0];

  // Calculate total days
  const start = new Date(rent_start_date);
  const end = new Date(rent_end_date);
  const diffTime = end.getTime() - start.getTime();
  const totalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (totalDays <= 0)
    throw new Error("rent_end_date must be after rent_start_date");
  const totalPrice = totalDays * vehicle.daily_rent_price;
  const bookingResult = await pool.query(
    `
    INSERT INTO bookings (
      customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status
    )
    VALUES ($1, $2, $3, $4, $5, 'active')
    RETURNING *;
    `,
    [customer_id, vehicle_id, rent_start_date, rent_end_date, totalPrice]
  );
  await pool.query(
    "UPDATE vehicles SET available_status = false WHERE id = $1",
    [vehicle_id]
  );

  return bookingResult.rows[0];
};

// Get All Bookings
const getAllBookings = async () => {
  const result = await pool.query("SELECT * FROM bookings ORDER BY id DESC");
  return result.rows;
};

// Get Bookings by Customer
const getBookingsByCustomer = async (customer_id: number) => {
  const result = await pool.query(
    "SELECT * FROM bookings WHERE customer_id = $1 ORDER BY id DESC",
    [customer_id]
  );
  return result.rows;
};

// Update Booking Status
const updateBookingStatus = async (id: number, status: string) => {
  const allowedStatuses = ["active", "cancelled", "returned"];
  if (!allowedStatuses.includes(status))
    throw new Error("Invalid status value");

  const result = await pool.query(
    "UPDATE bookings SET status = $1, updated_at = CURRENT_TIMESTAMP WHERE id = $2 RETURNING *",
    [status, id]
  );

  const updatedBooking = result.rows[0];

  if (updatedBooking && (status === "cancelled" || status === "returned")) {
    await pool.query(
      "UPDATE vehicles SET available_status = true WHERE id = $1",
      [updatedBooking.vehicle_id]
    );
  }

  return updatedBooking;
};

export const bookingServices = {
  createBooking,
  getAllBookings,
  getBookingsByCustomer,
  updateBookingStatus,
};
