// // // import {processPayment} from'../service/payment.js';

// // // export async function redirect(req, res) {
// // //     try {
// // //         const paymentData = req.body; // נתוני התשלום מהלקוח
// // //         const paymentResult = await processPayment(paymentData);
// // //         //לעדכן isPaid=true
// // //         res.status(200).json(paymentResult);
// // //         return;
// // //     } catch (error) {
// // //         console.log(error);
// // //         res.status(500).json({ error: error.message });
// // //         return;
// // //     }
// // // }


// // const paypalService = require('../services/paypalService');
// // const cartService = require('../services/cartService');
// // const purchasesService = require('../services/shoppingCardQueries');


// // const paypalController = {
// //   createPayment: async (req, res) => {
// //     try {
// //       const { amount } = req.body;
// //       const approvalUrl = await paypalService.createOrder(amount);
// //       res.json({ approvalUrl });
// //     } catch (err) {
// //       console.error("error creating payment", err);
// //       res.status(500).json({ error: "error creating payment" });
// //     }
// //   },


// // capturePayment: async (req, res) => {
// //   try {
// //     const orderId = req.params.orderId;
// //     const userId = req.user.id;
// //     const { lectureIds } = req.body;
// //     const capture = await paypalService.captureOrder(orderId);

// //     await purchasesService.savePurchases(userId, lectureIds);
// //     await cartService.clearCart(userId);

 
// //     res.json({ success: true, capture });
// //   } catch (err) {
// //     console.error("שגיאה בלכידת תשלום", err);
// //     res.status(500).json({ error: "שגיאה בלכידת תשלום" });
// //   }
// //   }

// // };

// // module.exports = paypalController;
// // import { createOrderService, captureOrderService } from '../services/paypalService.js';

// // export async function createOrder(req, res) {
// //     try {
// //         const amount = req.body.amount;
// //         const order = await createOrderService(amount);
// //         res.status(200).json({ id: order.id });
// //     } catch (err) {
// //         console.log(err);
// //         res.status(500).json({ error: err.message });
// //     }
// // }

// // export async function captureOrder(req, res) {
// //     try {
// //         const orderId = req.params.orderId;
// //         const capture = await captureOrderService(orderId);
// //         res.status(200).json({ success: true, capture });
// //     } catch (err) {
// //         console.log(err);
// //         res.status(500).json({ error: err.message });
// //     }
// // }
// import { createOrderService, captureOrderService } from '../services/paypalService';

// const paymentController = {
//     createPayment: async (req, res) => {
//         const { amount } = req.body;
//         try {
//             const approvalUrl = await createOrderService(amount);
//             res.json({ approvalUrl });
//         } catch (error) {
//             res.status(500).json({ error: error.message });
//         }
//     },

//     capturePayment: async (req, res) => {
//         const { orderId } = req.body;
//         try {
//             const captureResult = await captureOrderService(orderId);
//             res.json(captureResult);
//         } catch (error) {
//             res.status(500).json({ error: error.message });
//         }
//     }
// };

// export default paymentController;
