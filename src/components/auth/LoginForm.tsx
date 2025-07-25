"use client";

import React, { useState } from "react";
import { useGoogleLogin } from "@react-oauth/google";
import Input from "../ui/Input";
import Button from "../ui/Button";
import SocialLoginButtons from "./SocialLoginButtons";
import { useLogin } from "@/core/services/hooks/auth/useLogin";
import { ApiResponse, AuthResponseData } from "../../core/types/auth";

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, googleLogin, appleLogin, isPending } = useLogin();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login({ email: username, password });
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message || "Login failed");
      } else {
        setError("Login failed");
      }
    }
  };

  const googleLoginHook = useGoogleLogin({
    onSuccess: async (response) => {
      try {
        await googleLogin(response.access_token);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message || "Google login failed");
        } else {
          setError("Google login failed");
        }
      }
    },
    onError: (error) => {
      setError(error.error_description || "Google login failed");
    },
  });

  const handleAppleLogin = async () => {
    setError("");
    try {
      const appleToken = process.env.NEXT_PUBLIC_APPLE_TOKEN;
      if (!appleToken) {
        throw new Error("Apple token is not configured");
      }
      await appleLogin(appleToken);
    } catch (err) {
      const error = err as { code?: number; message?: string };
      switch (error.code) {
        case 401:
          setError("Authorization Token is not valid");
          break;
        case 404:
          setError("User not found");
          break;
        case 423:
          setError("User is blocked");
          break;
        default:
          setError(error.message || "Apple login failed");
      }
    }
  };

  return (
    <div className="max-w-md bg-main-bg mx-auto mt-10 p-6 bg-white rounded-lg border border-gray-200 shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
        Login
      </h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form onSubmit={handleLogin} aria-label="Login form">
        <Input
          label="Username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button
          type="submit"
          className="w-full bg-blue-600 text-white shadow-blue-sm"
          disabled={isPending}
        >
          {isPending ? "Logging in..." : "Login"}
        </Button>
      </form>

      <SocialLoginButtons
        onGoogleLogin={googleLoginHook}
        onAppleLogin={handleAppleLogin}
      />
    </div>
  );
};

export default LoginForm;
