// // import axios from 'axios';

// // export async function processPayment(paymentData) {
// //     // כאן תבצע קריאה ל-PayPal API עם הנתונים הנדרשים
// //     const response = await axios.post('https://api.paypal.com/v1/payments/payment', paymentData, {
// //         headers: {
// //             'Content-Type': 'application/json',
// //             'Authorization': `Bearer YOUR_ACCESS_TOKEN`
// //         }
// //     });
// //     return response.data;
// // }



// // // // paypalService.js
// // //  process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
// // // const paypal = require('@paypal/checkout-server-sdk');
// // // require('dotenv').config();

// // // const environment = new paypal.core.SandboxEnvironment(
// // //   process.env.PAYPAL_CLIENT_ID,
// // //   process.env.PAYPAL_CLIENT_SECRET
// // // );
// // // const client = new paypal.core.PayPalHttpClient(environment);

// // // async function createOrder(amount) {
// // //   const request = new paypal.orders.OrdersCreateRequest();
// // //   request.prefer("return=representation");
// // //   request.requestBody({
// // //     intent: "CAPTURE",
// // //     purchase_units: [{
// // //       amount: {
// // //         currency_code: "ILS",
// // //         value: amount.toString()
// // //       }
// // //     }],
// // //     application_context: {
// // //       return_url: "http://localhost:5173/paypal-success",
// // //       cancel_url: "http://localhost:5173/paypal-cancel"
// // //     }
// // //   });

// // //   const order = await client.execute(request);
// // //   return order.result.links.find(link => link.rel === "approve").href;
// // // }

// // // async function captureOrder(orderId) {
// // //   const request = new paypal.orders.OrdersCaptureRequest(orderId);
// // //   request.requestBody({});
// // //   const capture = await client.execute(request);
// // //   return capture.result;
// // // }

// // // module.exports = {
// // //   createOrder,
// // //   captureOrder
// // // };
// // const { sendEmail } = require('../utils/email');
// // const { contactTemplate } = require('../templates/emailTemplates');
// // require('dotenv').config({ path: '../.env' });


// // const contactController = {
// //   sendContactEmail: async (req, res) => {
// //     const { name, email, subject, message } = req.body;

// //     if (!name || !email || !message) {
// //       return res.status(400).json({ error: 'שדות חסרים' });
// //     }

// //     try {
// //       await sendEmail({
// //         from: `"טופס יצירת קשר" <${process.env.EMAIL_USER}>`,
// //         to: process.env.EMAIL_USER,
// //         subject: `פנייה חדשה מהאתר מאת ${name}`,
// //         html: contactTemplate({ name, email, subject, message })
// //       });

// //       res.sendStatus(200);
// //     } catch (err) {
// //       res.status(500).json({ error: 'there was an error sending the email' });
// //     }
// //   }
// // };

// // module.exports = contactController;

// import paypal from '@paypal/checkout-server-sdk';

// const clientId =  process.env.PAYPAL_CLIENT_ID;
// const clientSecret =  process.env.PAYPAL_CLIENT_SECRET;

// const environment = new paypal.core.SandboxEnvironment(clientId, clientSecret);
// const client = new paypal.core.PayPalHttpClient(environment);

//  async function createOrderService(amount) {
//     const request = new paypal.orders.OrdersCreateRequest();
//     request.requestBody({
//         intent: 'CAPTURE',
//         purchase_units: [{
//             amount: {
//                 currency_code: 'ILS',
//                 value: amount,
//             }
//         }],
//         application_context: {
//             return_url: "http://localhost:5173/paypal-success",
//             cancel_url: "http://localhost:5173/paypal-cancel"
//         }
//     });

//     try {
//         const order = await client.execute(request);
//         const approvalLink = order.result.links.find(link => link.rel === 'approve');
//         return approvalLink ? approvalLink.href : null;
//     } catch (error) {
//         console.error('Error creating order:', error);
//         throw new Error('Failed to create order');
//     }
// }

// export async function captureOrderService(orderId) {
//     const request = new paypal.orders.OrdersCaptureRequest(orderId);
//     request.requestBody({});

//     const capture = await client.execute(request);
//     return capture;
// }
