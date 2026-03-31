import { createContext, useContext, useEffect, useState } from "react";
import { fetchCurrentUser, loginUser, registerUser } from "../services/authService";

const AuthContext = createContext(null);

const storageKey = "expense-manager-auth";

export function AuthProvider({ children }) {
  const [token, setToken] = useState("");
  const [user, setUser] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(storageKey);

    if (!stored) {
      setLoadingAuth(false);
      return;
    }

    const session = JSON.parse(stored);
    setToken(session.token);
    setUser(session.user);

    fetchCurrentUser(session.token)
      .then((response) => {
        setUser(response.user);
        localStorage.setItem(storageKey, JSON.stringify({ token: session.token, user: response.user }));
      })
      .catch(() => {
        localStorage.removeItem(storageKey);
        setToken("");
        setUser(null);
      })
      .finally(() => {
        setLoadingAuth(false);
      });
  }, []);

  const persistSession = (session) => {
    setToken(session.token);
    setUser(session.user);
    localStorage.setItem(storageKey, JSON.stringify(session));
  };

  const handleRegister = async (payload) => {
    const session = await registerUser(payload);
    persistSession(session);
  };

  const handleLogin = async (payload) => {
    const session = await loginUser(payload);
    persistSession(session);
  };

  const logout = () => {
    localStorage.removeItem(storageKey);
    setToken("");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token && user),
        loadingAuth,
        login: handleLogin,
        register: handleRegister,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
