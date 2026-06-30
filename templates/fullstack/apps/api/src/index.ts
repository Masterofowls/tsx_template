import cors from "cors";
import { config } from "dotenv";
import { app } from "./app";

config();
app.use(cors());

const port = Number(process.env.API_PORT || 9001);
app.listen(port, "0.0.0.0", () => {
  console.log(`[api] listening on http://0.0.0.0:${port}`);
});
