import { pool } from "../../config/db";
import bcrypt from "bcrypt";

interface TUser {
  name?: string;
  email?: string;
  password?: string;
  phone?: string;
  role?: string;
}

const createUser = async (payload: TUser) => {
  const { name, email, password, phone, role } = payload;
  if (!name || !email || !password) {
    throw new Error("Name, email, and password are required");
  }

  if (role && role !== "admin" && role !== "customer") {
    throw new Error("Role must be 'admin' or 'customer'");
  }
  const hashedPassword = await bcrypt.hash(password, 10)
  const result = await pool.query(
    `INSERT INTO users (name, email, password, phone, role)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, email, hashedPassword, phone, role]
  );

  return result.rows[0];
};

// Get all users
const getAllUsers = async () => {
  const result = await pool.query("SELECT * FROM users ORDER BY id ASC");
  return result.rows;
};

// Get a single user by ID
const getUserById = async (id: number) => {
  const result = await pool.query("SELECT * FROM users WHERE id = $1", [id]);
  return result.rows[0];
};

// Update a user
const updateUser = async (id: number, payload: TUser) => {
  if (!payload) {
    throw new Error("Payload is missing");
  }
  const { name, email, password, phone, role } = payload;

  const result = await pool.query(
    `UPDATE users
     SET name = $2,
         email = $3,
         password = $4,
         phone = $5,
         role = $6
     WHERE id = $1
     RETURNING *`,
    [id, name, email, password, phone, role]
  );

  return result.rows[0];
};

// Delete a user
const deleteUser = async (id: number) => {
  const result = await pool.query(
    "DELETE FROM users WHERE id = $1 RETURNING *",
    [id]
  );

  return result.rows[0];
};

export const userServices = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
