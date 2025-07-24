"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useGoogleLogin } from "@react-oauth/google";
import Input from "../ui/Input";
import Button from "../ui/Button";
import SocialLoginButtons from "./SocialLoginButtons";
import {
  login,
  sendCode,
  verifyCode,
  googleLogin,
  appleLogin,
} from "@/core/services/api/auth/login/index";
import { ApiResponse, AuthResponseData } from "../../core/types/auth";
import { setAuthToken } from "../../lib/cookies";

const LoginForm: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const googleLoginHook = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      setError("");
      try {
        const response: ApiResponse<AuthResponseData> = await googleLogin({
          token: tokenResponse.access_token,
        });
        if (response.success) {
          const success = await setAuthToken(response.data.token);
          if (success) {
            router.push("/");
          } else {
            setError("Failed to set authentication token");
          }
        } else {
          setError(response.message);
        }
      } catch (err: unknown) {
        const error = err as Error;
        setError(error.message || "Google login failed");
      }
    },
    onError: () => setError("Google login failed"),
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response: ApiResponse<AuthResponseData> = await login({
        username,
        password,
      });
      if (response.success) {
        const success = await setAuthToken(response.data.token);
        if (success) {
          router.push("/");
        } else {
          setError("Failed to set authentication token");
        }
      } else {
        setError(response.message);
      }
    } catch (err: unknown) {
      const error = err as { code?: number; message?: string };
      switch (error.code) {
        case 401:
          setError("Invalid username or password");
          break;
        case 423:
          setError("User is blocked");
          break;
        default:
          setError(error.message || "Login failed");
      }
    }
  };

  const handleSendCode = async () => {
    setError("");
    try {
      const response: ApiResponse<null> = await sendCode({
        username,
        action: "login",
      });
      if (response.success) {
        setIsCodeSent(true);
      } else {
        setError(response.message);
      }
    } catch (err: unknown) {
      const error = err as { code?: number; message?: string };
      switch (error.code) {
        case 404:
          setError("User not found");
          break;
        default:
          setError(error.message || "Failed to send verification code");
      }
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response: ApiResponse<AuthResponseData> = await verifyCode({
        username,
        code,
      });
      if (response.success) {
        const success = await setAuthToken(response.data.token);
        if (success) {
          router.push("/");
        } else {
          setError("Failed to set authentication token");
        }
      } else {
        setError(response.message);
      }
    } catch (err: unknown) {
      const error = err as { code?: number; message?: string };
      switch (error.code) {
        case 404:
          setError("User not found");
          break;
        case 417:
          setError("Code is not valid");
          break;
        default:
          setError(error.message || "Verification failed");
      }
    }
  };

  const handleAppleLogin = async () => {
    setError("");
    try {
      const appleToken = process.env.NEXT_PUBLIC_APPLE_TOKEN;
      if (!appleToken) {
        throw new Error("Apple token is not configured");
      }
      const response: ApiResponse<AuthResponseData> = await appleLogin({
        token: appleToken,
      });
      if (response.success) {
        const success = await setAuthToken(response.data.token);
        if (success) {
          router.push("/");
        } else {
          setError("Failed to set authentication token");
        }
      } else {
        setError(response.message);
      }
    } catch (err: unknown) {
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

      {!isCodeSent ? (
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
          >
            Login
          </Button>
          {/* <Button
            type="button"
            variant="secondary"
            className="w-full mt-3"
            onClick={handleSendCode}
          >
            Send Verification Code
          </Button> */}
        </form>
      ) : (
        <form onSubmit={handleVerifyCode} aria-label="Verify code form">
          <Input
            label="Verification Code"
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <Button
            type="submit"
            className="w-full bg-blue-600 text-white shadow-md"
          >
            Verify Code
          </Button>
        </form>
      )}

      <SocialLoginButtons
        onGoogleLogin={googleLoginHook}
        onAppleLogin={handleAppleLogin}
      />
    </div>
  );
};

export default LoginForm;
