import { describe, it, expect } from "vitest";
import { demoRequestSchema } from "@/lib/validations/demo-request";

describe("demoRequestSchema Validation", () => {
  it("passes with valid complete inputs", () => {
    const validData = {
      name: "H. Ahmad Fauzi",
      organization: "Partai Persatuan Bangsa",
      role: "Sekretaris DPW",
      email: "ahmad.fauzi@partai.id",
      phone: "081234567890",
      organizationLevel: "provinsi",
      message: "Mohon dijadwalkan demo teknis untuk tim sekretariat kami.",
    };

    const result = demoRequestSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("passes with optional fields omitted or empty", () => {
    const validData = {
      name: "Siti Rahmawati",
      organization: "Partai Maju Sejahtera",
      role: "Ketua DPC",
      email: "siti@maju.org",
      phone: "",
      organizationLevel: "kabupaten_kota",
      message: "",
    };

    const result = demoRequestSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("fails with invalid email", () => {
    const invalidData = {
      name: "Ahmad",
      organization: "Partai A",
      role: "Sekretaris",
      email: "invalid-email-format",
      organizationLevel: "pusat",
    };

    const result = demoRequestSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.path[0]).toBe("email");
    }
  });

  it("fails when required string fields are too short or empty", () => {
    const invalidData = {
      name: "A",
      organization: "",
      role: "S",
      email: "valid@partai.id",
      organizationLevel: "pusat",
    };

    const result = demoRequestSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it("fails on invalid organizationLevel enum value", () => {
    const invalidData = {
      name: "Ahmad",
      organization: "Partai A",
      role: "Sekretaris",
      email: "valid@partai.id",
      organizationLevel: "tingkat_antariksa",
    };

    const result = demoRequestSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
