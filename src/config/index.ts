import path from "path";
import dotenv from "dotenv";

dotenv.config({ path: path.join(process.cwd(), ".env") });
const config = {
  connection_string: process.env.DATABASE_URL,
  port: process.env.PORT || 3000,
  jwt_secret: process.env.JWT_SECRET as string,
};
export default config;
