// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/admin";

export default function Login() {
  const navigate = useNavigate();
  const brandColor = "#155752";

  const [email_id, setEmail] = useState(""); // match backend field name
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      // Call your API helper
      const data = await login(email_id, password);

      // Adjust according to the actual backend response shape
      // If your backend returns { token, admin } directly:
      const token = data?.token || data?.data?.token;
      const admin = data?.admin || data?.data?.admin;

      if (!token) {
        throw new Error(data?.message || "No token received from server");
      }

      // Store auth data in localStorage so axios interceptor can find it
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(admin || {}));
      localStorage.setItem("isLoggedIn", "true");

      // Go to dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error("Login error:", err);
      setErrorMessage(
        err?.response?.data?.message ||
          err?.message ||
          "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setErrorMessage("");

    try {
      // Initialize Google Sign-In
      if (!window.google) {
        throw new Error("Google Sign-In not available");
      }

      // Create Google Sign-In instance
      const googleAuth = window.google.accounts.oauth2.initTokenClient({
        client_id: process.env.REACT_APP_GOOGLE_CLIENT_ID || "YOUR_GOOGLE_CLIENT_ID", // Replace with your actual Google Client ID
        scope: "email profile",
        callback: async (response) => {
          try {
            // Get user info from Google
            const userInfo = await fetch(`https://www.googleapis.com/oauth2/v2/userinfo?access_token=${response.access_token}`);
            const userData = await userInfo.json();

            // Call your backend API to authenticate with Google
            // You'll need to implement this endpoint in your backend
            const loginData = await login(userData.email, null, {
              googleToken: response.access_token,
              googleUser: userData
            });

            const token = loginData?.token || loginData?.data?.token;
            const admin = loginData?.admin || loginData?.data?.admin;

            if (!token) {
              throw new Error(loginData?.message || "No token received from server");
            }

            // Store auth data
            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(admin || {}));
            localStorage.setItem("isLoggedIn", "true");

            // Go to dashboard
            navigate("/dashboard");
          } catch (err) {
            console.error("Google login error:", err);
            setErrorMessage(
              err?.response?.data?.message ||
                err?.message ||
                "Google login failed. Please try again."
            );
          } finally {
            setGoogleLoading(false);
          }
        },
      });

      // Trigger Google Sign-In
      googleAuth.requestAccessToken();
    } catch (err) {
      console.error("Google Sign-In error:", err);
      setErrorMessage("Google Sign-In is not available. Please use email login.");
      setGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-6">
          <img
            src="/logo.jpeg"
            alt="TOSBS Logo"
            className="h-12 object-contain"
          />
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {errorMessage && (
            <p className="text-red-500 text-sm">{errorMessage}</p>
          )}

          <div>
            <label className="block text-sm font-medium mb-1">Email Id</label>
            <input
              type="email"
              placeholder="tusharsharma@gmail.com"
              value={email_id}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              placeholder="Tushar@123"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-600"
              required
            />
          </div>

          <button
            type="submit"
            className={`w-full text-white py-2 rounded-lg ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            style={{ background: brandColor }}
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* Divider */}
        <div className="my-6 flex items-center">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-sm text-gray-500">or</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

        {/* Google Sign-In Button */}
        <button
          onClick={handleGoogleSignIn}
          disabled={googleLoading}
          className={`w-full flex items-center justify-center gap-3 py-2 px-4 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors ${
            googleLoading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {googleLoading ? (
            <div className="w-5 h-5 border-2 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          ) : (
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
          )}
          {googleLoading ? "Signing in..." : "Continue with Google"}
        </button>

        <br />
        <h3>
          Don't have an account?{" "}
          <a href="/register" style={{ color: brandColor }}>
            Register
          </a>
        </h3>
      </div>
    </div>
  );
}
