import express from 'express';
import { sendEmail } from '../controllers/sendMail.js';

const sendMailRouter = express.Router();
sendMailRouter.use(express.json())
sendMailRouter.post('/', sendEmail);

export default sendMailRouter;

