import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { pool, query } from "../config/db.js";

dotenv.config({ override: true });

const username = String(process.env.ADMIN_USERNAME || "").trim();
const email = String(process.env.ADMIN_EMAIL || "")
  .trim()
  .toLowerCase();
const password = String(process.env.ADMIN_PASSWORD || "");

async function createAdmin() {
  if (!username || !email || password.length < 14) {
    throw new Error(
      "Set ADMIN_USERNAME, ADMIN_EMAIL, and an ADMIN_PASSWORD of at least 14 characters before running this command",
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("ADMIN_EMAIL must be a valid email address");
  }

  const existing = await query("SELECT id FROM admins WHERE username = ? OR email = ? LIMIT 1", [
    username,
    email,
  ]);
  if (existing.length) {
    throw new Error("An admin with that username or email already exists");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await query("INSERT INTO admins (username, email, password_hash) VALUES (?, ?, ?)", [
    username,
    email,
    passwordHash,
  ]);
  console.log(`Created admin account for ${email}`);
}

createAdmin()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => pool.end());
