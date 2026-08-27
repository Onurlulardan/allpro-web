import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { db, getDb } from "@/db";
import { inquiries } from "@/db/schema";
import { isUnit } from "@/lib/units";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name,
      company = "",
      email,
      phone = "",
      subject,
      message,
      consent,
      unit = "energy",
    } = body as Record<string, string | boolean>;

    if (!name || !email || !phone || !subject || !message) {
      return NextResponse.json(
        { message: "Lütfen zorunlu alanları doldurun." },
        { status: 400 },
      );
    }
    if (!consent) {
      return NextResponse.json(
        { message: "KVKK onayı olmadan form gönderilemez." },
        { status: 400 },
      );
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email))) {
      return NextResponse.json(
        { message: "Geçerli bir e-posta girin." },
        { status: 400 },
      );
    }

    const resolvedUnit = isUnit(String(unit)) ? unit : "energy";

    await getDb();

    await db.insert(inquiries).values({
      id: randomUUID(),
      unit: String(resolvedUnit),
      name: String(name),
      company: String(company),
      email: String(email),
      phone: String(phone),
      subject: String(subject),
      message: String(message),
      createdAt: new Date(),
    });

    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 465,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({
        from: `"ALLPRO İletişim" <${process.env.SMTP_USER}>`,
        to: process.env.SMTP_TO || process.env.SMTP_USER,
        subject: `İletişim formu: ${subject}`,
        html: `<p><b>Ad:</b> ${name}</p><p><b>Şirket:</b> ${company || "-"}</p><p><b>E-posta:</b> ${email}</p><p><b>Telefon:</b> ${phone}</p><p><b>Konu:</b> ${subject}</p><p>${String(message).replace(/\n/g, "<br>")}</p>`,
      });
    }

    return NextResponse.json({
      message: "Mesajınız alındı. En kısa sürede dönüş yapacağız.",
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Mesaj kaydedilemedi." },
      { status: 500 },
    );
  }
}
