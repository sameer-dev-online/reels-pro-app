"use client";
import { api } from "@/lib/axious";
import { signupSchema } from "@/zodSchemas/signup";
import { useRouter } from "next/navigation"; // ✅ updated hook (next/navigation)
import React, { useState } from "react";
import { toast } from "react-toastify";
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { AxiosError } from "axios";
import { ApiResponse } from "../../../types/apiResponse";
export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
     const form = useForm<z.infer<typeof signupSchema>>({
      resolver: zodResolver(signupSchema),
      defaultValues: {
        email: "",
        password: "",
        confirmPassword: "",
        fullName: ""
      }
     })
  const onSubmit = async (data:  z.infer<typeof signupSchema>) => {
     const {email,password,confirmPassword, fullName} = data;
    try {
      setLoading(true);
      const response = await api.post("/api/auth/signup", { email, password,confirmPassword,fullName });
      if (response.data?.success) {
        toast.success(response.data.message || "Successfully registered. Please login.");
        router.push("/login");
      } 
    } catch (error: unknown) {
      const axiousError = error as AxiosError<ApiResponse>
      toast.error(axiousError.response?.data.message || "Signup failed.")
    } finally {
      setLoading(false);
    }
  };
 return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-black to-zinc-950 p-4">
      <div className="w-full max-w-md bg-zinc-900/70 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-2xl p-8 text-gray-100">
        <h2 className="text-3xl font-semibold text-center mb-6 tracking-tight">
          Create your <span className="text-purple-400">ReelsPro</span> account
        </h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* FullName field */}
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-300">Full Name:</FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="Enter your full name."
                      className="bg-zinc-800 border-zinc-700 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {/* Email Field */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-300">Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      className="bg-zinc-800 border-zinc-700 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Password Field */}
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-300">Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Enter your password"
                      className="bg-zinc-800 border-zinc-700 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Confirm Password Field */}
            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm text-gray-300">Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="Re-enter your password"
                      className="bg-zinc-800 border-zinc-700 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 transition-all duration-200"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-xl transition-all duration-200 shadow-lg hover:shadow-purple-500/30"
            >
              {loading ?  "creating account...": "Sign Up" }
            </Button>

            <p className="text-center text-sm text-gray-400 mt-4">
              Already have an account?{" "}
              <a href="/login" className="text-purple-400 hover:underline">
                Log in
              </a>
            </p>
          </form>
        </Form>
      </div>
    </div>
  );
  
}
