import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);     // { id, name, role }
    const [loading, setLoading] = useState(true);

    // Fetch user details from backend using cookie
    const fetchUser = async () => {
        try {
            const res = await fetch("/api/auth/me", {
                credentials: "include",  // send cookies frontend → backend
            });

            if (res.ok) {
                const data = await res.json();
                setUser(data);    // data = { id, name, role }
            } else {
                setUser(null);
            }
        } catch (err) {
            setUser(null);
            console.error("Failed to fetch user:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUser();
    }, []);

    const logout = async () => {
        await fetch("/api/auth/logout", {
            method: "POST",
            credentials: "include"
        });

        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, fetchUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
