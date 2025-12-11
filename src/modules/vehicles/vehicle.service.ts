import { pool } from "../../config/db";

const createVehicle = async (payload: any) => {
  const {
    vehicle_name,
    vehicle_is,
    registration_number,
    daily_rent_price,
    available_status,
  } = payload;

  const result = await pool.query(
    `
    INSERT INTO vehicles (vehicle_name, vehicle_is, registration_number, daily_rent_price, available_status)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *;
    `,
    [
      vehicle_name,
      vehicle_is,
      registration_number,
      daily_rent_price,
      available_status ?? true,
    ]
  );

  return result.rows[0];
};

const getAllVehicles = async () => {
  const result = await pool.query(`SELECT * FROM vehicles`);
  return result.rows;
};

const getSingleVehicle = async (id: number) => {
  const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [id]);
  return result.rows[0];
};

const updateVehicle = async (id: number, payload: any) => {
  const {
    vehicle_name,
    vehicle_is ,
    registration_number,
    daily_rent_price,
    available_status,
  } = payload;

  const result = await pool.query(
    `UPDATE vehicles
       SET vehicle_name = $2,
           vehicle_is = $3,
           registration_number = $4,
           daily_rent_price = $5,
           available_status = $6,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $1
       RETURNING *`,
    [
      id,
      vehicle_name,
      vehicle_is,
      registration_number,
      daily_rent_price,
      available_status,
    ]
  );

  return result.rows[0];
};

const deleteVehicle = async (id: number) => {
  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows[0];
};

export const vehicleServices = {
  createVehicle,
  getAllVehicles,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
};
