import { NextRequest, NextResponse } from "next/server";
import { demoRequestSchema } from "@/lib/validations/demo-request";
import { checkRateLimit } from "@/lib/rate-limit";
import { db } from "@/db";
import { demoRequests } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const forwarded = request.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : "127.0.0.1";

    const rateLimit = checkRateLimit(ip, 5, 60000);
    if (!rateLimit.success) {
      return NextResponse.json(
        {
          error: {
            code: "RATE_LIMITED",
            message: "Terlalu banyak permohonan dari perangkat Anda. Silakan coba beberapa saat lagi.",
          },
        },
        {
          status: 429,
          headers: {
            "Retry-After": Math.ceil((rateLimit.reset - Date.now()) / 1000).toString(),
          },
        }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Format payload JSON tidak valid",
          },
        },
        { status: 400 }
      );
    }

    const validationResult = demoRequestSchema.safeParse(body);
    if (!validationResult.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of validationResult.error.issues) {
        const fieldName = issue.path[0] as string;
        if (fieldName && !fieldErrors[fieldName]) {
          fieldErrors[fieldName] = issue.message;
        }
      }

      return NextResponse.json(
        {
          error: {
            code: "VALIDATION_ERROR",
            message: "Data permohonan tidak memenuhi kriteria validasi",
            fields: fieldErrors,
          },
        },
        { status: 400 }
      );
    }

    const { name, organization, role, email, phone, organizationLevel, message } =
      validationResult.data;

    let createdId: string;
    try {
      const inserted = await db
        .insert(demoRequests)
        .values({
          name,
          organization,
          role,
          email,
          phone: phone || null,
          organizationLevel,
          message: message || null,
          status: "new",
        })
        .returning({ id: demoRequests.id });

      createdId = inserted[0]?.id || crypto.randomUUID();
    } catch {
      if (process.env.NODE_ENV !== "production") {
        createdId = crypto.randomUUID();
      } else {
        return NextResponse.json(
          {
            error: {
              code: "INTERNAL_ERROR",
              message: "Gagal menyimpan permohonan demo ke sistem.",
            },
          },
          { status: 500 }
        );
      }
    }

    return NextResponse.json(
      {
        data: {
          id: createdId,
          status: "new",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      {
        error: {
          code: "INTERNAL_ERROR",
          message: "Terjadi kesalahan internal pada server.",
        },
      },
      { status: 500 }
    );
  }
}
