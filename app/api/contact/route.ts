//'use client';
// import { NextResponse } from "next/server";
// import nodemailer from "nodemailer";
// import { ContactValidator } from "@/app/lib/validators/contact";

// export async function POST(request: Request) {
//   try {
//     // 1. Parse and validate request body using Zod
//     const body = await request.json();
//     const validatedData = ContactValidator.parse(body); // throws if invalid

//     const { firstName, lastName, email, phone, message } = validatedData;

//     // 2. Setup Nodemailer transporter
//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.GMAIL_USER,
//         pass: process.env.GMAIL_PASS,
//       },
//     });

//     // 3. Send email
//     await transporter.sendMail({
//       from: `"${firstName} ${lastName}" <${email}>`,
//       to: process.env.TO_EMAIL,
//       subject: "Email From RM'S Digital PRINTING Website",
//       html: `
//         <h3>New message from your RM'S Digital PRINTING website contact form</h3>
//         <p><strong>Name:</strong> ${firstName} ${lastName}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone || "N/A"}</p>
//         <p><strong>Message:</strong><br/>${message}</p>
//       `,
//     });

//     return NextResponse.json({ success: true });
//   } catch (err) {
//     // 4. Handle Zod validation errors separately
//     if (err instanceof Error && "issues" in err) {
//       return NextResponse.json(
//         { success: false, errors: err.issues },
//         { status: 400 }
//       );
//     }

//     console.error("Email sending failed:", err);
//     return NextResponse.json({ success: false }, { status: 500 });
//   }
// }

//
//WITH UNSTASH/QSTASH
// import { NextResponse } from "next/server";
// import { ContactValidator } from "@/app/lib/validators/contact";
// import { Client } from "@upstash/qstash";

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const validatedData = ContactValidator.parse(body);

//     const qstash = new Client({
//       token: process.env.QSTASH_TOKEN!,
//     });

//     if (process.env.NODE_ENV === "development") {
//       // ✅ LOCAL: call directly
//       await fetch("http://localhost:3000/api/send-email", {
//         method: "POST",
//         body: JSON.stringify(validatedData),
//       });
//     } else {
//       // ✅ PRODUCTION: use QStash
//       await qstash.publishJSON({
//         url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/send-email`,
//         body: validatedData,
//       });
//     }

//     return NextResponse.json({ success: true });
//   } catch (err: any) {
//     if (err.issues) {
//       return NextResponse.json(
//         { success: false, errors: err.issues },
//         { status: 400 }
//       );
//     }

//     console.error("Failed to enqueue email task:", err);
//     return NextResponse.json({ success: false }, { status: 500 });
//   }
// }
//
//
//
//WITH UNSTASH/QSTASH AND ZOD VALIDATION
// import { NextResponse } from "next/server";
// import { ContactValidator } from "@/app/lib/validators/contact";
// import { Client } from "@upstash/qstash";
// import { ZodError } from "zod"; // ✅ ADD THIS

// export async function POST(request: Request) {
//   try {
//     const body = await request.json();
//     const validatedData = ContactValidator.parse(body);

//     const qstash = new Client({
//       token: process.env.QSTASH_TOKEN!,
//     });

//     if (process.env.NODE_ENV === "development") {
//       await fetch("http://localhost:3000/api/send-email", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(validatedData),
//       });
//     } else {
//       await qstash.publishJSON({
//         url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/send-email`,
//         body: validatedData,
//       });
//     }

//     return NextResponse.json({ success: true });
//   } catch (err: unknown) {
//     // ✅ Proper Zod error handling
//     if (err instanceof ZodError) {
//       return NextResponse.json(
//         {
//           success: false,
//           errors: err.issues, // 👈 this is what frontend uses
//         },
//         { status: 400 }
//       );
//     }

//     console.error("Failed to enqueue email task:", err);

//     return NextResponse.json(
//       {
//         success: false,
//         message: "Internal server error",
//       },
//       { status: 500 }
//     );
//   }
// }
//
//
//WITH ZOD, DOMPURIFY AND UNSTASH/QSTASH
import { NextResponse } from "next/server";
import { ContactValidator } from "@/app/lib/validators/contact";
import { Client } from "@upstash/qstash";
import { ZodError } from "zod";
import { sanitizeInput } from "@/app/lib/sanitizer/sanitize";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // ✅ 1. Validate first
    const validatedData = ContactValidator.parse(body);

    // ✅ 2. Sanitize AFTER validation
    const sanitizedData = {
      firstName: sanitizeInput(validatedData.firstName),
      lastName: sanitizeInput(validatedData.lastName),
      email: sanitizeInput(validatedData.email),
      phone: validatedData.phone ? sanitizeInput(validatedData.phone) : undefined,
      message: sanitizeInput(validatedData.message),
    };

    const qstash = new Client({
      token: process.env.QSTASH_TOKEN!,
    });

    if (process.env.NODE_ENV === "development") {
      await fetch("http://localhost:3000/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // ✅ send sanitized data
        body: JSON.stringify(sanitizedData),
      });
    } else {
      await qstash.publishJSON({
        url: `${process.env.NEXT_PUBLIC_BASE_URL}/api/send-email`,
        // ✅ send sanitized data
        body: sanitizedData,
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    if (err instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: err.issues,
        },
        { status: 400 }
      );
    }

    console.error("Failed to enqueue email task:", err);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}

