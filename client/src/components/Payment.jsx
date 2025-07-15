// // // import React, { useEffect } from 'react';
// // // import requests from './tools/requests';

// // // const Payment = () => {
// // //     useEffect(() => {
// // //         const script = document.createElement('script');
// // //         script.src = 'https://www.paypal.com/sdk/js?client-id=YOUR_CLIENT_ID';
// // //         script.async = true;
// // //         script.onload = () => {
// // //             window.paypal.Buttons({
// // //                 createOrder: function (data, actions) {
// // //                     return actions.order.create({
// // //                         purchase_units: [{
// // //                             amount: {
// // //                                 value: '10.00' // סכום התשלום
// // //                             }
// // //                         }]
// // //                     });
// // //                 },
// // //                 onApprove: async function (data, actions) {
// // //                     const details = await actions.order.capture();
// // //                     alert('תשלום בוצע בהצלחה: ' + details.id);

// // //                     // שליחת פרטי התשלום לשרת שלך
// // //                     try {
// // //                         const paymentDetails = {
// // //                             orderId: details.id,
// // //                             amount: details.purchase_units[0].amount.value,
// // //                         };
// // //                         const response = await requests.post('payments', paymentDetails, 'POST');
// // //                         console.log('Response from server:', response);
// // //                         if (response.message == "succeed payment") {
// // //                             try {
// // //                                 await requests.post('send-email', {}, 'POST'); 
// // //                                 console.log('Email sent successfully');
// // //                             } catch (error) {
// // //                                 console.error('Error sending email:', error);
// // //                             }
// // //                         }
// // //                     } catch (error) {
// // //                         console.error('Error sending payment details to server:', error);
// // //                     }
// // //                 }
// // //             }).render('#paypal-button-container');
// // //         };
// // //         document.body.appendChild(script);
// // //     }, []);

// // //     return <div id="paypal-button-container"></div>;
// // // };

// // // export default Payment;


// // import { useParams } from "react-router-dom";
// // import { PayPalButtons } from "@paypal/react-paypal-js";
// // import { Link, useNavigate } from 'react-router-dom';
// // import { useEffect, useState, useCallback } from "react";
// // import axios from "axios";

// // export default function Purchase() {
// //     const navigate = useNavigate();
// //   const { id } = useParams();
// //   const [lectures, setLectures] = useState([]);
// //   const [total, setTotal] = useState(0);
// //   const [downloadReady, setDownloadReady] = useState(false);
// //   const [alertMsg, setAlertMsg] = useState('');

// //   const showTempMessage = (msg) => {
// //     setAlertMsg(msg);
// //     setTimeout(() => setAlertMsg(''), 3000);
// //   };

// //   useEffect(() => {
// //     const fetchData = async () => {
// //       try {
// //         if (id === "cart") {
// //           const res = await axios.get("http://localhost:3000/cart", { withCredentials: true });
// //           setLectures(res.data);
// //           const sum = res.data.reduce((acc, item) => acc + parseFloat(item.price), 0);
// //           setTotal(sum.toFixed(2));
// //         } else {
// //           const res = await axios.get(`http://localhost:3000/recordedLectures/${id}`, { withCredentials: true });
// //           setLectures([res.data]);
// //           setTotal(parseFloat(res.data.price).toFixed(2));
// //         }
// //       } catch (err) {
// //         console.error("שגיאה בטעינת ההרצאות:", err);
// //       }
// //     };

// //     fetchData();
// //   }, [id]);

// //   const createOrder = useCallback(async () => {
// //     const res = await axios.post(
// //       "http://localhost:3000/paypal/create",
// //       { amount: total },
// //       { withCredentials: true }
// //     );
// //     const approvalUrl = res.data.approvalUrl;
// //     const orderId = new URL(approvalUrl).searchParams.get("token");
// //     return orderId;
// //   }, [total]);

// //   const onApprove = useCallback(
// //     async (data) => {
// //       const lectureIds = lectures.map((lec) => lec.id || lec.lecture_id);
// //       const res = await axios.post(
// //         `http://localhost:3000/paypal/capture/${data.orderID}`,
// //         { lectureIds },
// //         { withCredentials: true }
// //       );

// //       if (res.data.success) {
// //         showTempMessage("הרכישה הצליחה!");
// //         setDownloadReady(true);
// //         navigate("/my-lectures"); // Redirect to purchases page after successful payment

// //       } else {
// //         showTempMessage("שגיאה באישור התשלום");
// //       }
// //     },
// //     [lectures]
// //   );

// //   const onError = (err) => {
// //     console.error("שגיאה במהלך התשלום:", err);
// //     showTempMessage("שגיאה במהלך התשלום");
// //   };

// //   if (lectures.length === 0) return <p>טוען...</p>;

// //   return (
// //     <div style={{ maxWidth: '600px', margin: '0 auto', padding: '2em' }}>
// //       <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
// //         רכישת {id === 'cart' ? 'העגלה שלך' : lectures[0].title}
// //       </h2>

// //       {alertMsg && (
// //         <div style={{
// //           backgroundColor: '#fff3cd',
// //           color: '#856404',
// //           border: '1px solid #ffeeba',
// //           padding: '10px',
// //           margin: '15px 0',
// //           borderRadius: '5px',
// //           textAlign: 'center',
// //           fontWeight: 'bold'
// //         }}>
// //           {alertMsg}
// //         </div>
// //       )}

// //       <ul>
// //         {lectures.map((lec) => (
// //           <li key={lec.id || lec.lecture_id}>
// //             {lec.title} - ₪{lec.price}
// //           </li>
// //         ))}
// //       </ul>

// //       <p style={{ marginTop: '1em' }}>סה״כ לתשלום: ₪{total}</p>

// //       <PayPalButtons
// //         createOrder={createOrder}
// //         onApprove={onApprove}
// //         onError={onError}
// //       />

// //       {downloadReady && (
// //         <div style={{ marginTop: '1em' }}>
// //           <h3>ההרצאות זמינות להורדה:</h3>
// //           <ul>
// //             {lectures.map((lec) => (
// //               <li key={lec.id}>
// //                 <a href={`http://localhost:3000/purchases/download/${lec.id}`} download>
// //                   הורד את {lec.title}
// //                 </a>
// //               </li>
// //             ))}
// //           </ul>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }
// import React from 'react';
// import { PayPalButtons } from "@paypal/react-paypal-js";

// const Payment = ({ amount }) => {
//     const createOrder = async (data, actions) => {
//         const order = await fetch('http://localhost:3000/paypal/create', {
//             method: 'post',
//             headers: {
//                 'content-type': 'application/json'
//             },
//             body: JSON.stringify({ amount })
//         }).then((res) => res.json());

//         return order.id;
//     };

//     const onApprove = async (data, actions) => {
//         const details = await actions.order.capture();
//         console.log('Transaction completed by ' + details.payer.name.given_name);
//         // כאן תוכל לשלוח את פרטי התשלום לשרת שלך
//     };

//     return (
//         <PayPalButtons
//             createOrder={createOrder}
//             onApprove={onApprove}
//         />
//     );
// };

// export default PayPalCheckoutButton;
import { useState } from 'react';

export default function Payment() {

        
   
    return (
       <></>
    )
}
