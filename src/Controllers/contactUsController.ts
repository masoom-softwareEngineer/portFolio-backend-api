import { type Request , type Response } from 'express'
import dotenv from 'dotenv'
import { Resend } from 'resend';
dotenv.config()
const resend = new Resend(process.env.RESEND_API_KEY);
export const ContactUs = async (req: Request, res: Response) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: "Please fill all fields" });
        }

        await resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'qudratullahmasoom6688@gmail.com',
            subject: `New Portfolio Message from ${name}`, 
            html: `
                <div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee;">
                    <h2 style="color: #3b82f6;">New Contact Form Submission</h2>
                    <p><strong>Name:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p style="background: #f9f9f9; padding: 15px; border-radius: 5px;">
                        <strong>Message:</strong><br/>
                        ${message}
                    </p>
                    <hr />
                    <p style="font-size: 12px; color: #888;">Sent from your Portfolio Website</p>
                </div>
            `
        });

        res.status(200).json({ message: "Message sent successfully!" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Failed to send message. Please try again later." });
    }
};

