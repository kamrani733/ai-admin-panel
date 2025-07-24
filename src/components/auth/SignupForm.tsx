"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { signup } from "../../lib/api";
import { ApiResponse, AuthResponseData } from "../../lib/type";

const SignupForm: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const response: ApiResponse<AuthResponseData> = await signup({
        email,
        password,
        firstName,
        lastName,
      });
      if (response.success) {
        localStorage.setItem("token", response.data.token);
        router.push("/");
      } else {
        setError(response.message);
      }
    } catch (err: any) {
      switch (err.code) {
        case 401:
          setError("Invalid email or password");
          break;
        case 423:
          setError("User is blocked");
          break;
        default:
          setError(err.message || "Signup failed");
      }
    }
  };

  return (
    <div className="max-w-max min-w-96 mx-auto mt-10 p-6 bg-white rounded-lg border border-gray-200 shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">
        Sign Up
      </h2>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}

      <form onSubmit={handleSignup} aria-label="Signup form">
        <Input
          label="First Name"
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          required
        />
        <Input
          label="Last Name"
          type="text"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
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
          className="w-full bg-blue-600 text-white shadow-md"
        >
          Sign Up
        </Button>
      </form>
      <p className="mt-4 text-center text-sm">
        Already have an account?{" "}
        <a href="/auth/login" className="text-blue-600 hover:underline">
          Login
        </a>
      </p>
    </div>
  );
};

export default SignupForm;
