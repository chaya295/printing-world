import { sendEmailService } from '../service/sendMail.js';

export async function sendEmail(req, res) {
    try {
        console.log("dggfd");
        await sendEmailService();
        res.status(200).json({ message: 'Email sent successfully' });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: error.message });
    }
}

