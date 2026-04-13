import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import compression from "compression";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(compression());
  app.use(express.json());

  // Request logging for API
  app.use("/api/*", (req, res, next) => {
    console.log(`[API Request] ${req.method} ${req.originalUrl}`);
    next();
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Helper function to create transporter with fallback
  const createTransporter = async () => {
    const smtpHost = process.env.SMTP_HOST || 'smtp.zoho.com';
    let smtpPort = parseInt(process.env.SMTP_PORT || '587');
    let smtpSecure = process.env.SMTP_SECURE === 'true';

    const getConfig = (port: number, secure: boolean) => ({
      host: smtpHost,
      port: port,
      secure: secure,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      requireTLS: port === 587,
      connectionTimeout: 10000, // 10 seconds
      greetingTimeout: 10000,
      socketTimeout: 10000,
      tls: { rejectUnauthorized: false, minVersion: 'TLSv1.2' }
    });

    let transporter = nodemailer.createTransport(getConfig(smtpPort, smtpSecure));

    try {
      console.log(`Verifying SMTP connection on port ${smtpPort}...`);
      await transporter.verify();
      return transporter;
    } catch (error: any) {
      console.error(`SMTP verification failed on port ${smtpPort}:`, error.message);
      
      // If we used 587 and it timed out (common in cloud environments), fallback to 465
      if (smtpPort === 587 && (error.message.includes('timeout') || error.message.includes('ETIMEDOUT'))) {
        console.log('Port 587 timed out. Attempting automatic fallback to Port 465 (SSL)...');
        transporter = nodemailer.createTransport(getConfig(465, true));
        await transporter.verify();
        console.log('Fallback to port 465 successful!');
        return transporter;
      }
      
      throw error;
    }
  };

  // Test SMTP endpoint
  app.post("/api/test-smtp", async (req, res) => {
    const { email } = req.body;
    console.log(`Testing SMTP for: ${email}`);
    
    try {
      const transporter = await createTransporter();
      
      await transporter.sendMail({
        from: `"Boutiq Test" <${process.env.SMTP_USER}>`,
        to: email || process.env.SMTP_USER,
        subject: "SMTP Test Connection",
        text: "If you are reading this, your SMTP settings are working correctly! The server successfully bypassed network blocks."
      });

      res.json({ message: "SMTP Test Successful! Check your inbox." });
    } catch (error) {
      console.error("SMTP Test Error:", error);
      res.status(500).json({ 
        error: "SMTP Test Failed", 
        details: error instanceof Error ? error.message : String(error) 
      });
    }
  });

  // API routes
  app.post("/api/checkout", async (req, res) => {
    console.log("POST /api/checkout - Request received");
    const { items, customer, payment, shipping, total } = req.body;

    if (!items || !customer) {
      console.error("Checkout error: Missing items or customer data");
      return res.status(400).json({ error: "Missing order details" });
    }

    const orderDetails = items.map((item: any) => 
      `${item.qty}x ${item.name} (${item.flavor}) - $${(item.price * item.qty).toFixed(2)}`
    ).join('\n');

    const emailBody = `
New Order Received!

CUSTOMER DETAILS:
Name: ${customer.name}
Email: ${customer.email}
Phone: ${customer.phone}
Address: ${customer.address}

ORDER SUMMARY:
${orderDetails}

Shipping: ${shipping?.name || 'Standard'} ($${(shipping?.price || 0).toFixed(2)})
Payment Method: ${payment}
TOTAL: $${total.toFixed(2)}

Please contact the customer to complete the payment.
    `;

    try {
      const transporter = await createTransporter();
      const adminEmail = process.env.ADMIN_EMAIL || 'sales@boutiqswitchvapes.us';

      // Send email to Admin
      await transporter.sendMail({
        from: `"Boutiq Switch Store" <${process.env.SMTP_USER}>`,
        to: adminEmail,
        subject: `New Order from ${customer.name}`,
        text: emailBody,
      });

      // Send confirmation email to Customer
      await transporter.sendMail({
        from: `"Boutiq Switch Store" <${process.env.SMTP_USER}>`,
        to: customer.email,
        subject: `Order Confirmation - Boutiq Switch`,
        text: `Hi ${customer.name},\n\nThank you for your order! We've received your request and are processing it now.\n\nORDER SUMMARY:\n${orderDetails}\n\nTotal: $${total.toFixed(2)}\n\nOur team will contact you shortly via email or phone with payment instructions for ${payment}.\n\nBest regards,\nBoutiq Switch Team`,
      });

      console.log("Emails sent successfully");
      res.status(200).json({ message: "Order submitted successfully" });
    } catch (error) {
      console.error("Checkout error (SMTP):", error);
      res.status(500).json({ 
        error: "Failed to send order emails",
        details: error instanceof Error ? error.message : "Unknown SMTP error"
      });
    }
  });

  // Error handler for JSON responses
  app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error("Unhandled Error:", err);
    res.status(500).json({ 
      error: "Internal Server Error", 
      details: err instanceof Error ? err.message : String(err) 
    });
  });

  // 404 handler for API routes
  app.use("/api/*", (req, res) => {
    res.status(404).json({ error: `API route not found: ${req.method} ${req.originalUrl}` });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
