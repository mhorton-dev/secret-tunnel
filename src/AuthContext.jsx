import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // TODO: signup
  const signUp = async (credentials) => {
    try {
      const response = await fetch(`${API}/signup`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          body: JSON.stringify(credentials),
        },
      });
      if (response.status === 200) {
        const result = await response.json();
        setToken(result.token);
        setLocation("TABLET");
      }
    } catch (error) {
      console.log(error);
    }
  };

  // TODO: authenticate
  const authenticate = async () => {
    try {
      if (!token) {
        console.log("No token found!");
      }
      const response = await fetch(`{API}/"authenticate`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!response.ok) console.log("Authorization failed!");
      setLocation("TUNNEL");
    } catch (error) {
      console.log(error);
    }
  };

  const value = { location, signUp, authenticate };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
