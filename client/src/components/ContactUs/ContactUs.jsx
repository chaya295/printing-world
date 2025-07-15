import { useState } from 'react';
import requests from '../tools/requests';
import styles from "../Navigation/Navigation.module.css";
export default function ContactUs() {

    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

   const handleSubmit = async (e) => {
        e.preventDefault();

        const contactData = {
            email: email,
            message: message,
        };

        try {
            await requests.post('send-email', contactData, 'POST');
            setEmail("");
            setMessage("");
        } catch (error) {
            alert("שגיאה בשליחת המייל: " + error);
        }
    };

        return (
            <>

                <div className={styles.contactBox}>
                    <h3 className={styles.contactTitle}>צור קשר</h3>
                    <form onSubmit={handleSubmit} className={styles.contactForm}>
                        <input
                            type="email"
                            placeholder="אימייל"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className={styles.input}
                        />
                        <textarea
                            placeholder="הודעה"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            required
                            className={styles.textarea}
                        />
                        <button type="submit" className={styles.submitButton}>שלח</button>
                    </form>
                </div>
            </>
        )
    }



