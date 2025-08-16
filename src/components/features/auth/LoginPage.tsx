"use client";

// import React, { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import Image from "next/image";
// import { useLogin } from "@/core/hook/auth/useLogin";
import { useLoginForm } from "@/core/hook/auth/useLoginForm";

export default function LoginPage() {
   const {
    formData,
    errors,
    isLoading,
    handleInputChange,
    handleSubmit,
  } = useLoginForm();
  // const [formData, setFormData] = useState({
  //   username: "",
  //   password: "",
  // });
  // const [errors, setErrors] = useState({
  //   username: "",
  //   password: "",
  // });

  // const { mutate: login, isPending: isLoading } = useLogin();

  // const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value,
  //   }));
  //   if (errors[name as keyof typeof errors]) {
  //     setErrors((prev) => ({
  //       ...prev,
  //       [name]: "",
  //     }));
  //   }
  // };

  // const validateForm = () => {
  //   const newErrors = {
  //     username: "",
  //     password: "",
  //   };

  //   if (!formData.username.trim()) {
  //     newErrors.username = "Username is required";
  //   }

  //   if (!formData.password.trim()) {
  //     newErrors.password = "Password is required";
  //   } else if (formData.password.length < 4) {
  //     newErrors.password = "Password must be at least 4 characters";
  //   }

  //   setErrors(newErrors);
  //   return !newErrors.username && !newErrors.password;
  // };

  // const handleSubmit = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (!validateForm()) {
  //     return;
  //   }

  //   login({
  //     username: formData.username,
  //     password: formData.password,
  //   });
  // };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-background dark:bg-background transition-colors">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <Image
              src="/faviconAI.png"
              alt="Logo"
              width={64}
              height={64}
              className="w-16 h-16"
            />
          </div>
          <h2 className="text-3xl font-bold text-foreground dark:text-foreground">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm text-muted-foreground dark:text-muted-foreground">
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Input
              type="text"
              name="username"
              radius="full"
              label="Username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleInputChange}
              error={errors.username}
              className="w-full px-4 py-3 transition-all duration-200 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              disabled={isLoading}
            />
          </div>

          <div>
            <Input
              type="password"
              name="password"
              radius="full"
              label="Password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleInputChange}
              error={errors.password}
              className="w-full px-4 py-3 transition-all duration-200 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
              disabled={isLoading}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={isLoading}
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-3 rounded-lg transition-all duration-200 shadow-primary hover:shadow-primary-hover disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>
        </form>
      </div>
    </div>
  );
}
