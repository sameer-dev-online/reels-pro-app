"use client";
import { signinSchema } from "@/zodSchemas/signin";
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
import { signIn } from "next-auth/react";
function LoginPage() {
  const [loading, setIsloading] = useState<boolean>(false)
  const router = useRouter();
  const form = useForm<z.infer<typeof signinSchema>>({
    resolver: zodResolver(signinSchema),
    defaultValues: {
      email: "",
      password: ""
    }
  })
  const onSubmit = async(data: z.infer<typeof signinSchema>) => {
    const {email,password} = data;
    setIsloading(true)
    const result = await signIn("credentials", {
      email,
      password: password.toString(),
      redirect: false,
    });
     if (result?.error) {
      setIsloading(false)
      console.log(result)
      toast.error(result.error || "login failed");

    } else {
      toast.success("Successfully loggedin.")
      setIsloading(false)
      router.push("/"); // redirect after login
    } 
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-900 via-black to-zinc-950 p-4">
      <div className="w-full max-w-md bg-zinc-900/70 backdrop-blur-md border border-zinc-800 rounded-2xl shadow-2xl p-8 text-gray-100">
        <h2 className="text-3xl font-semibold text-center mb-6 tracking-tight">
          Welcome back to <span className="text-purple-400">ReelsPro</span>
        </h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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

            {/* Forgot Password + Login Button */}
            <div className="flex items-center justify-between">
              <a href="/forgot-password" className="text-sm text-purple-400 hover:underline">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              className="w-full mt-2 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-xl transition-all duration-200 shadow-lg hover:shadow-purple-500/30"
            >
              {loading ? "logging...": "login"}
            </Button>

            <p className="text-center text-sm text-gray-400 mt-4">
              Don’t have an account?{" "}
              <a href="/register" className="text-purple-400 hover:underline">
                Sign up
              </a>
            </p>
          </form>
        </Form>
      </div>
    </div>
  );
}

export default LoginPage