import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(sessionStorage.getItem("ppt-erp-user")); }
    catch { return null; }
  });

  const login = ({ email, role }) => {
    const account = {
      name: email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, c => c.toUpperCase()),
      email,
      role
    };
    sessionStorage.setItem("ppt-erp-user", JSON.stringify(account));
    setUser(account);
  };

  const logout = () => {
    sessionStorage.removeItem("ppt-erp-user");
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
