import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();


const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS  
    }
});

export async function sendEmailService() {
    const mailOptions = {
        from:process.env.EMAIL_USER,
        to: 'c0556700295@gmail.com',
        subject: 'התקבלה הזמנה חדשה',
        text: 'יש לך הזמנה חדשה!'
    };

   try {
    console.log("mail",mailOptions);
    
        const info = await transporter.sendMail(mailOptions);
        return info.response;
    } catch (error) {
        throw error;
        
    }
}
