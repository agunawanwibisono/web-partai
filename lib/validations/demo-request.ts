import { z } from "zod";

export const OrganizationLevelEnum = z.enum([
  "pusat",
  "provinsi",
  "kabupaten_kota",
  "kecamatan",
  "sekretariat",
  "lainnya",
]);

export type OrganizationLevel = z.infer<typeof OrganizationLevelEnum>;

export const DemoRequestStatusEnum = z.enum([
  "new",
  "contacted",
  "qualified",
  "closed",
]);

export type DemoRequestStatus = z.infer<typeof DemoRequestStatusEnum>;

export const demoRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter")
    .max(120, "Nama maksimal 120 karakter"),
  organization: z
    .string()
    .trim()
    .min(2, "Nama organisasi/partai minimal 2 karakter")
    .max(180, "Nama organisasi maksimal 180 karakter"),
  role: z
    .string()
    .trim()
    .min(2, "Jabatan minimal 2 karakter")
    .max(120, "Jabatan maksimal 120 karakter"),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Format alamat email tidak valid")
    .max(254, "Email maksimal 254 karakter"),
  phone: z
    .string()
    .trim()
    .max(30, "Nomor telepon/WhatsApp maksimal 30 karakter")
    .optional()
    .or(z.literal("")),
  organizationLevel: OrganizationLevelEnum,
  message: z
    .string()
    .trim()
    .max(2000, "Catatan pesan maksimal 2000 karakter")
    .optional()
    .or(z.literal("")),
});

export type DemoRequestInput = z.infer<typeof demoRequestSchema>;
