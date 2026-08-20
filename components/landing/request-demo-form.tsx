"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, AlertCircle } from "lucide-react";
import {
  demoRequestSchema,
  type DemoRequestInput,
} from "@/lib/validations/demo-request";
import { SITE_CONFIG } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

export interface RequestDemoFormProps {
  onSuccess?: () => void;
}

export function RequestDemoForm({ onSuccess }: RequestDemoFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [submittedData, setSubmittedData] = React.useState<{
    id?: string;
    organization?: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      name: "",
      organization: "",
      role: "",
      email: "",
      phone: "",
      organizationLevel: "pusat",
      message: "",
    },
  });

  const onSubmit = async (data: DemoRequestInput) => {
    setServerError(null);

    try {
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        if (response.status === 429) {
          setServerError("Terlalu banyak permohonan dari perangkat Anda. Silakan coba beberapa saat lagi.");
          return;
        }

        const msg =
          result?.error?.message ||
          "Gagal memproses permohonan demo. Pastikan data yang Anda masukkan sudah benar.";
        setServerError(msg);
        return;
      }

      setIsSuccess(true);
      setSubmittedData({
        id: result?.data?.id,
        organization: data.organization,
      });
      reset();
      onSuccess?.();
    } catch {
      setServerError("Terjadi kendala koneksi ke server. Silakan periksa jaringan Anda dan coba lagi.");
    }
  };

  if (isSuccess) {
    return (
      <div
        className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 sm:p-8 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground">Permohonan Demo Berhasil Dikirim!</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
            Terima kasih atas minat perwakilan <strong className="text-foreground">{submittedData?.organization}</strong>. Tim spesialis PartaiOS akan menghubungi Anda melalui email/WhatsApp dalam kurun waktu 1x24 jam kerja untuk penjadwalan presentasi.
          </p>
        </div>
        {submittedData?.id && (
          <p className="text-xs font-mono text-muted-foreground">
            Nomor Tiket Permohonan: <span className="font-semibold text-foreground">{submittedData.id}</span>
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      {serverError && (
        <div
          className="flex items-start gap-2.5 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-xs text-destructive"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Name */}
        <div className="space-y-1.5">
          <Label htmlFor="name" required>
            Nama Lengkap
          </Label>
          <Input
            id="name"
            placeholder="cth. H. Ahmad Fauzi"
            error={!!errors.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
            disabled={isSubmitting}
            {...register("name")}
          />
          {errors.name && (
            <p id="name-error" className="text-xs text-destructive">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Organization */}
        <div className="space-y-1.5">
          <Label htmlFor="organization" required>
            Nama Organisasi / Partai
          </Label>
          <Input
            id="organization"
            placeholder="cth. Partai Persatuan Bangsa"
            error={!!errors.organization}
            aria-invalid={!!errors.organization}
            aria-describedby={errors.organization ? "org-error" : undefined}
            disabled={isSubmitting}
            {...register("organization")}
          />
          {errors.organization && (
            <p id="org-error" className="text-xs text-destructive">
              {errors.organization.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Role */}
        <div className="space-y-1.5">
          <Label htmlFor="role" required>
            Jabatan / Posisi
          </Label>
          <Input
            id="role"
            placeholder="cth. Sekretaris DPW / Staf Sekjen"
            error={!!errors.role}
            aria-invalid={!!errors.role}
            aria-describedby={errors.role ? "role-error" : undefined}
            disabled={isSubmitting}
            {...register("role")}
          />
          {errors.role && (
            <p id="role-error" className="text-xs text-destructive">
              {errors.role.message}
            </p>
          )}
        </div>

        {/* Organization Level */}
        <div className="space-y-1.5">
          <Label htmlFor="organizationLevel" required>
            Tingkatan Kepengurusan
          </Label>
          <Select
            id="organizationLevel"
            error={!!errors.organizationLevel}
            aria-invalid={!!errors.organizationLevel}
            aria-describedby={errors.organizationLevel ? "level-error" : undefined}
            disabled={isSubmitting}
            {...register("organizationLevel")}
          >
            {SITE_CONFIG.organizationLevels.map((lvl) => (
              <option key={lvl.value} value={lvl.value}>
                {lvl.label}
              </option>
            ))}
          </Select>
          {errors.organizationLevel && (
            <p id="level-error" className="text-xs text-destructive">
              {errors.organizationLevel.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="email" required>
            Alamat Email Resmi
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="sekretariat@partai.id"
            error={!!errors.email}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={isSubmitting}
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="text-xs text-destructive">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <Label htmlFor="phone">Nomor Telepon / WhatsApp</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="0812-3456-7890"
            error={!!errors.phone}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            disabled={isSubmitting}
            {...register("phone")}
          />
          {errors.phone && (
            <p id="phone-error" className="text-xs text-destructive">
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <Label htmlFor="message">Catatan Kebutuhan Khusus (Opsional)</Label>
        <Textarea
          id="message"
          rows={3}
          placeholder="Tuliskan kebutuhan khusus, estimasi jumlah wilayah, atau jadwal demo yang diharapkan..."
          error={!!errors.message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
          disabled={isSubmitting}
          {...register("message")}
        />
        {errors.message && (
          <p id="message-error" className="text-xs text-destructive">
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          size="lg"
          className="w-full font-bold text-base shadow-md"
          loading={isSubmitting}
        >
          {isSubmitting ? "Mengirim Permohonan..." : "Kirim Permohonan Demo"}
        </Button>
      </div>

      <p className="text-[11px] text-center text-muted-foreground mt-2">
        Data kontak Anda hanya digunakan untuk koordinasi penjadwalan demo produk resmi dan tidak akan disebarluaskan.
      </p>
    </form>
  );
}
