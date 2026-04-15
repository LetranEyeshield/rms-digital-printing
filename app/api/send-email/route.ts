// import { NextResponse } from "next/server";
// import nodemailer from "nodemailer";

// export async function POST(request: Request) {
//   try {
//     const { firstName, lastName, email, phone, message } =
//       await request.json();

//     const transporter = nodemailer.createTransport({
//       service: "gmail",
//       auth: {
//         user: process.env.GMAIL_USER,
//         pass: process.env.GMAIL_PASS,
//       },
//     });

//     await transporter.sendMail({
//       from: `"${firstName} ${lastName}" <${email}>`,
//       to: process.env.TO_EMAIL,
//       subject: "Email From RM'S MUG PRINTING Website",
//       html: `
//         <h3>New message from your website</h3>
//         <p><strong>Name:</strong> ${firstName} ${lastName}</p>
//         <p><strong>Email:</strong> ${email}</p>
//         <p><strong>Phone:</strong> ${phone || "N/A"}</p>
//         <p><strong>Message:</strong><br/>${message}</p>
//       `,
//     });

//     return NextResponse.json({ success: true });
//   } catch (err) {
//     console.error("Email failed:", err);
//     return NextResponse.json({ success: false }, { status: 500 });
//   }
// }
//
//
//
//WITH VERIFY SIGNATURE
import nodemailer from "nodemailer";
import { verifySignatureAppRouter } from "@upstash/qstash/nextjs";

const handler = async (request: Request) => {
  try {
    const { firstName, lastName, email, phone, message } = await request.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"${firstName} ${lastName}" <${email}>`,
      to: process.env.TO_EMAIL,
      subject: "Email From RM'S Digital Printing Website",
      html: `
        <h3>New message from your website</h3>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "N/A"}</p>
        <p><strong>Message:</strong><br/>${message}</p>
      `,
    });

    console.log("Email sent:", info);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
    });
  } catch (err) {
    console.error("Email failed:", err);
    return new Response(JSON.stringify({ success: false }), {
      status: 500,
    });
  }
};

export const POST =
  process.env.NODE_ENV === "development"
    ? handler // ✅ no verification locally
    : verifySignatureAppRouter(handler); // 🔒 protected in prod
