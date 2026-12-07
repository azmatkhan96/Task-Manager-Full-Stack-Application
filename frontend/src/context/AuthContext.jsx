import { createContext, useContext, useEffect, useState } from "react";

import { loginUser, getCurrentUser, logoutUser } from "../services/authService";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const verifyUser = async () => {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await getCurrentUser();

                const currentUser =
                    response.data.data ?? response.data.user ?? response.data;

                setUser(currentUser);

                localStorage.setItem("user", JSON.stringify(currentUser));
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        verifyUser();
    }, []);

    const login = async (credentials) => {
        const response = await loginUser(credentials);

        const token = response.data.access_token ?? response.data.token;

        if (!token) {
            throw new Error("JWT token missing in login response");
        }

        localStorage.setItem("token", token);

        try {
            const userResponse = await getCurrentUser();

            const currentUser =
                userResponse.data.data ??
                userResponse.data.user ??
                userResponse.data;

            setUser(currentUser);

            localStorage.setItem("user", JSON.stringify(currentUser));

            return currentUser;
        } catch (error) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            throw error;
        }
    };

    const logout = async () => {
        try {
            if (localStorage.getItem("token")) {
                await logoutUser();
            }
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAdmin: user?.role?.name === "admin",
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
