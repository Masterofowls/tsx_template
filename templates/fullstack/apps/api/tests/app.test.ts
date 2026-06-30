import request from "supertest";
import { app } from "../src/app";

describe("API", () => {
  it("returns health", async () => {
    const response = await request(app).get("/health");
    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  it("sanitizes xss payload", async () => {
    const response = await request(app)
      .post("/sanitize")
      .send({ value: `<script>alert("x")</script><p>ok</p>` });

    expect(response.statusCode).toBe(200);
    expect(response.body.sanitized).not.toContain("<script>");
  });
});
