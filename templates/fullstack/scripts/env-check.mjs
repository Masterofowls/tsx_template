import { config } from "dotenv";

config();

if (!process.env.NODE_ENV) {
  throw new Error("NODE_ENV is missing.");
}

console.log("Environment variables look good.");
