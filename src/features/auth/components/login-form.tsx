"use client";

import React, { useState } from "react";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { ShineBorder } from "@/components/magicui/shine-border";
import { useLogin } from "@/core/services/hook/auth/useLogin";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({ email: "", password: "" });

  const { mutate, isPending } = useLogin();

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Simple validation
    const newErrors = { email: "", password: "" };
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    if (password.length < 3)
      newErrors.password = "The password should be atleast 3 character";

    setErrors(newErrors);

    if (!newErrors.email && !newErrors.password) {
      mutate({ email, password });
    }
  }

  return (
    <>
      <div className="relative overflow-hidden m-auto max-w-[350px] w-full bg-white rounded-lg border p-6">
        <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} />
        <div className="mb-6">
          <h2 className="text-[20px] font-semibold">Login</h2>
        </div>
        <div>
          <form onSubmit={onSubmit} className="space-y-3 w-[100%]">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <Input
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <Input
                type="password"
                placeholder="enter the password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password}</p>
              )}
            </div>

            <Button type="submit" className="w-full mt-5" disabled={isPending}>
              Submit
            </Button>
          </form>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
