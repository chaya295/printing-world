import React, { useState } from "react";
import requests from "../tools/requests";
import { useCart } from "../tools/CartContext";
import styles from "./Login.module.css";
import { useAuth } from "../tools/AuthContext";

export default function Login() {
    const { setUser } = useAuth();
    const { setCartItems, setIsLoggedIn } = useCart();
    const [details, setDetails] = useState({ email: "", password: "" });
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [successLogin, setSuccessLogin] = useState("");
    const [isConnected, setIsConnected] = useState(!!localStorage.getItem("currentUser")
    );
    const [error, setError] = useState(null);
    const handleSubmit = async () => {
        try {
            const checkOrAddUser = await requests.post("users", details, "POST");
            if (checkOrAddUser.message) {
                localStorage.setItem("currentUser", JSON.stringify(checkOrAddUser.body.id));
                setSuccessLogin(checkOrAddUser.message);
                setIsConnected(true);
                let userCart;
                if (checkOrAddUser.message === "Login successful") {
                    userCart = await requests.get(`shoppingCart/?user_id=${checkOrAddUser.body.id}`);
                }
                setIsLoggedIn(true);
                setTimeout(() => {
                    setUser(checkOrAddUser.body);
                    setCartItems(userCart || []);
                    setIsModalOpen(false);
                    setDetails({ email: "", password: "" });
                    setSuccessLogin("");
                }, 300);
            }
        } catch (e) {
            setError(e);
        }
    };

    const logOut = () => {
        localStorage.clear("currentUser");
        setIsConnected(false);
        setIsLoggedIn(false);
        setUser(null);
    };

    return (
        <div className={styles.loginWrapper}>
            {isConnected ? (
                <button className={styles.logoutButton} onClick={logOut}>התנתק</button>
            ) : (
                <button className={styles.loginButton} onClick={() => setIsModalOpen(true)}>התחבר</button>
            )}

            {isModalOpen && (
                <div className={styles.modal}>
                    <div className={styles.modalContent}>
                        <button className={styles.closeButton} onClick={() => setIsModalOpen(false)}>×</button>
                        <h2 className={styles.title}>התחברות</h2>
                        <label className={styles.label}>
                            כתובת מייל:
                            <input
                                className={styles.input}
                                type="email"
                                value={details.email}
                                onChange={(e) => setDetails({ ...details, email: e.target.value })}
                            />
                        </label>
                        <label className={styles.label}>
                            סיסמה:
                            <input
                                className={styles.input}
                                type="password"
                                value={details.password}
                                onChange={(e) => setDetails({ ...details, password: e.target.value })}
                            />
                        </label>
                        <button className={styles.submitButton} onClick={handleSubmit}>התחבר</button>
                        <div className={styles.message}>{successLogin}</div>
                    </div>
                </div>
            )}
        </div>
    );
}
