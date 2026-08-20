import { describe, it, expect, beforeEach } from "vitest";
import { POST } from "@/app/api/demo-requests/route";
import { resetRateLimitStore } from "@/lib/rate-limit";
import { NextRequest } from "next/server";

describe("POST /api/demo-requests Integration Tests", () => {
  beforeEach(() => {
    resetRateLimitStore();
  });

  function createMockRequest(body: unknown, ip: string = "10.0.0.1"): NextRequest {
    return new NextRequest("http://localhost:3000/api/demo-requests", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": ip,
      },
      body: JSON.stringify(body),
    });
  }

  it("returns 201 Created and persists request for valid body", async () => {
    const req = createMockRequest({
      name: "Bambang Sudibyo",
      organization: "Partai Harapan Bangsa",
      role: "Ketua DPD",
      email: "bambang@harapan.org",
      phone: "081122334455",
      organizationLevel: "provinsi",
      message: "Ingin migrasi dari sistem surat manual ke digital.",
    });

    const res = await POST(req);
    expect(res.status).toBe(201);

    const json = await res.json();
    expect(json.data).toBeDefined();
    expect(json.data.id).toBeDefined();
    expect(json.data.status).toBe("new");
  });

  it("returns 400 Bad Request with field errors for invalid body", async () => {
    const req = createMockRequest({
      name: "B", // too short
      organization: "",
      role: "Ketua",
      email: "invalid-email-address",
      organizationLevel: "pusat",
    });

    const res = await POST(req);
    expect(res.status).toBe(400);

    const json = await res.json();
    expect(json.error).toBeDefined();
    expect(json.error.code).toBe("VALIDATION_ERROR");
    expect(json.error.fields).toBeDefined();
    expect(json.error.fields.name).toBeDefined();
    expect(json.error.fields.email).toBeDefined();
  });

  it("returns 429 Too Many Requests when rate limit threshold is exceeded", async () => {
    const ip = "10.0.0.99";

    // 5 allowed requests
    for (let i = 0; i < 5; i++) {
      const req = createMockRequest(
        {
          name: `User ${i}`,
          organization: "Partai Tes",
          role: "Staf",
          email: `user${i}@partai.id`,
          organizationLevel: "pusat",
        },
        ip
      );
      const res = await POST(req);
      expect(res.status).toBe(201);
    }

    // 6th request must trigger rate limit
    const blockedReq = createMockRequest(
      {
        name: "User 6",
        organization: "Partai Tes",
        role: "Staf",
        email: "user6@partai.id",
        organizationLevel: "pusat",
      },
      ip
    );

    const blockedRes = await POST(blockedReq);
    expect(blockedRes.status).toBe(429);

    const json = await blockedRes.json();
    expect(json.error.code).toBe("RATE_LIMITED");
  });
});
