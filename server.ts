import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Transporter Config
const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || "587"),
  secure: process.env.EMAIL_SECURE === "true",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// API Routes
app.post("/api/send-booking-confirmation", async (req, res) => {
  const { booking, vehicle } = req.body;

  if (!booking || !vehicle) {
    return res.status(400).json({ error: "Missing booking or vehicle data" });
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.warn("Email dispatch skipped: Credentials not configured in .env");
    return res.json({ success: true, message: "Booking recorded. Emails skipped due to missing config." });
  }

  try {
    const adminEmail = "infoubrental@gmail.com";
    const customerEmail = booking.customerDetails.email;

    // 1. Customer HTML Template
    const customerHtml = `
      <div style="background-color: #000000; color: #ffffff; font-family: 'Arial', sans-serif; padding: 40px; max-width: 600px; margin: auto; border: 1px solid #eab308;">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #eab308; margin: 0; text-transform: uppercase; letter-spacing: 2px;">UB RENTAL</h1>
          <p style="color: #666; font-size: 12px; margin-top: 5px;">PREMIUM SELF-DRIVE SERVICE</p>
        </div>
        
        <div style="border-bottom: 1px solid #333; padding-bottom: 20px; margin-bottom: 20px;">
          <h2 style="font-size: 18px; margin: 0;">BOOKING CONFIRMATION</h2>
          <p style="color: #eab308; font-size: 14px; margin: 5px 0 0 0;">ID: ${booking.id || 'N/A'}</p>
        </div>

        <p>Dear <strong>${booking.customerDetails.name}</strong>,</p>
        <p>Your luxury experience is officially reserved. We are getting your <strong>${vehicle.name}</strong> ready for dispatch.</p>

        <div style="background-color: #111; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3 style="color: #eab308; font-size: 14px; margin-top: 0; text-transform: uppercase;">Reservation Details</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="color: #666; padding: 5px 0;">Vehicle:</td><td style="text-align: right; font-weight: bold;">${vehicle.name}</td></tr>
            <tr><td style="color: #666; padding: 5px 0;">Pickup:</td><td style="text-align: right;">${booking.bookingDetails.pickupDate} @ ${booking.bookingDetails.pickupTime}</td></tr>
            <tr><td style="color: #666; padding: 5px 0;">Drop-off:</td><td style="text-align: right;">${booking.bookingDetails.dropDate} @ ${booking.bookingDetails.dropTime}</td></tr>
            <tr><td style="color: #666; padding: 5px 0;">Booking Type:</td><td style="text-align: right; text-transform: capitalize;">${booking.bookingDetails.type}</td></tr>
          </table>
        </div>

        <div style="background-color: #111; padding: 20px; border-radius: 10px; margin: 20px 0;">
          <h3 style="color: #eab308; font-size: 14px; margin-top: 0; text-transform: uppercase;">Financial Summary</h3>
          <table style="width: 100%; border-collapse: collapse;">
            <tr><td style="color: #666; padding: 5px 0;">Total Amount:</td><td style="text-align: right;">₹${booking.totalAmount}</td></tr>
            <tr><td style="color: #666; padding: 5px 0;">Amount Paid:</td><td style="text-align: right; color: #22c55e;">₹${booking.payment.amount}</td></tr>
            <tr><td style="color: #666; padding: 5px 0;">Balance Due:</td><td style="text-align: right;">₹${booking.totalAmount - booking.payment.amount}</td></tr>
            <tr><td style="color: #666; padding: 5px 0;">Status:</td><td style="text-align: right; color: #eab308; font-weight: bold; text-transform: uppercase;">${booking.payment.status}</td></tr>
          </table>
        </div>

        <div style="border: 1px dashed #eab308; padding: 15px; margin: 20px 0; font-size: 12px; color: #eab308; background-color: rgba(234, 179, 8, 0.05);">
          <strong>⚠️ SECURITY DEPOSIT:</strong> A refundable security deposit of ₹${vehicle.securityDeposit || 12000} is payable OFFLINE during vehicle pickup.
        </div>

        <div style="font-size: 12px; color: #888; margin-top: 40px; border-top: 1px solid #333; padding-top: 20px;">
          <p><strong>Office:</strong> Gwalior, MP, India</p>
          <p><strong>Contact:</strong> +91 9131652192</p>
          <p><a href="https://wa.me/919131652192" style="color: #eab308; text-decoration: none;">Click here to Chat on WhatsApp</a></p>
        </div>
      </div>
    `;

    // 2. Admin HTML Template
    const adminHtml = `
      <div style="font-family: sans-serif; max-width: 800px; border: 2px solid #000; padding: 20px;">
        <h1 style="background: #000; color: #fff; padding: 10px;">NEW BOOKING RECEIVED</h1>
        <p><strong>Booking ID:</strong> ${booking.id || 'N/A'}</p>
        <hr/>
        <h3>Customer Details</h3>
        <p><strong>Name:</strong> ${booking.customerDetails.name}</p>
        <p><strong>Phone:</strong> ${booking.customerDetails.phone}</p>
        <p><strong>Email:</strong> ${booking.customerDetails.email}</p>
        <p><strong>Aadhaar:</strong> ${booking.documents.aadhaarNumber}</p>
        <p><strong>License:</strong> ${booking.documents.licenseNumber}</p>
        <p><strong>Address:</strong> ${booking.customerDetails.city}, ${booking.customerDetails.state}</p>
        <p><strong>Destination:</strong> ${booking.customerDetails.destination}</p>
        
        <hr/>
        <h3>Trip & Vehicle</h3>
        <p><strong>Vehicle:</strong> ${vehicle.name}</p>
        <p><strong>Plan:</strong> ${booking.bookingDetails.type}</p>
        <p><strong>Pickup:</strong> ${booking.bookingDetails.pickupDate} ${booking.bookingDetails.pickupTime}</p>
        <p><strong>Drop:</strong> ${booking.bookingDetails.dropDate} ${booking.bookingDetails.dropTime}</p>

        <hr/>
        <h3>Payment Info</h3>
        <p><strong>Total Price:</strong> ₹${booking.totalAmount}</p>
        <p><strong>Amount Paid:</strong> ₹${booking.payment.amount}</p>
        <p><strong>UTR ID:</strong> ${booking.payment.utr}</p>
        <p><strong>Payment Screenshot:</strong> <a href="${booking.payment.screenshotUrl}">View Payment</a></p>
        <hr/>
        <p style="color: #666; font-size: 10px;">All documents are attached to this email.</p>
      </div>
    `;

    // Attachments implementation
    const attachments = [];
    const docLinks = [
      { name: 'Aadhaar_Front', url: booking.documents.aadhaarFrontUrl },
      { name: 'Aadhaar_Back', url: booking.documents.aadhaarBackUrl },
      { name: 'License_Front', url: booking.documents.licenseFrontUrl },
      { name: 'License_Back', url: booking.documents.licenseBackUrl },
      { name: 'Selfie', url: booking.documents.selfieUrl },
      { name: 'Payment_Screenshot', url: booking.payment.screenshotUrl },
    ];

    for (const link of docLinks.filter(l => l.url)) {
      try {
        const response = await fetch(link.url);
        const arrayBuffer = await response.arrayBuffer();
        attachments.push({
          filename: `${link.name}.jpg`,
          content: Buffer.from(arrayBuffer),
        });
      } catch (err) {
        console.error(`Failed to fetch attachment ${link.name}:`, err);
      }
    }

    // Send Customer Mail
    await transporter.sendMail({
      from: `"UB RENTAL" <${process.env.EMAIL_USER}>`,
      to: customerEmail,
      subject: "UB RENTAL Booking Confirmation – Your Vehicle is Reserved",
      html: customerHtml,
    });

    // Send Admin Mail
    await transporter.sendMail({
      from: `"UB RENTAL SYSTEM" <${process.env.EMAIL_USER}>`,
      to: adminEmail,
      subject: `NEW BOOKING: ${booking.id || 'UNSET'} - ${booking.customerDetails.name}`,
      html: adminHtml,
      attachments: attachments,
    });

    res.json({ success: true, message: "Emails sent successfully" });
  } catch (error: any) {
    console.error("Email error:", error);
    if (error.responseCode === 535) {
      console.error("\n❌ EMAIL AUTHENTICATION FAILED ❌");
      console.error("It looks like your EMAIL_USER or EMAIL_PASS environment variables are incorrect.");
      console.error("If you are using Gmail, you MUST use an 'App Password', NOT your standard Gmail password.");
      console.error("1. Go to your Google Account -> Security -> 2-Step Verification -> App Passwords.");
      console.error("2. Generate a new App Password (16 letters).");
      console.error("3. Add EMAIL_PASS=the-16-letter-password to your Secrets/Environment Variables.\n");
    }
    res.status(500).json({ error: "Failed to send emails", details: error.message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
