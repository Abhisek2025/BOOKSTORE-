import nodemailer from "nodemailer";

export const footerMail = async (req, res) => {
  try {
    const { email } = req.body;

    // Validation
    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App Password
      },
    });

    // Send admin mail
    await transporter.sendMail({
      from: `"BookStore Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Admin email
      subject: "📩 New Newsletter Subscription",
      html: `
        <div style="font-family: Arial, sans-serif; background:#f4f6f8; padding:20px;">
          <div style="max-width:600px; margin:auto; background:#ffffff; border-radius:8px; padding:20px;">
            
            <h2 style="color:#4f46e5; text-align:center;">
              📢 New Footer Subscription
            </h2>

            <p style="font-size:15px; color:#333;">
              A new user has subscribed to your newsletter.
            </p>

            <div style="margin-top:20px; padding:15px; background:#f1f5f9; border-radius:6px;">
              <p style="margin:0; font-size:14px;">
                <strong>Email:</strong> 
                <a href="mailto:${email}" style="color:#2563eb;">
                  ${email}
                </a>
              </p>
            </div>

            <p style="margin-top:30px; font-size:13px; color:#666;">
              📍 This email was generated from your website footer subscription form.
            </p>

            <hr style="margin:20px 0;" />

            <p style="font-size:12px; color:#999; text-align:center;">
              © ${new Date().getFullYear()} BookStore. All rights reserved.
            </p>
          </div>
        </div>
      `,
    });

    res.status(200).json({
      message: "Subscribed successfully 🎉",
    });
  } catch (error) {
    console.error("MAIL ERROR:", error);
    res.status(500).json({
      message: "Subscription failed. Please try again later.",
    });
  }
};
