import { pool } from "./config/db";
import app from "./app";
import config from "./config";
const port = config.port;
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

const testDB = async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("DB Connected at:", res.rows[0].now);
  } catch (err) {
    console.error("DB Connection Error:", err);
  }
};

testDB();
