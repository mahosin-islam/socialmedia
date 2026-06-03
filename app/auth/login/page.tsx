"use client";
import { singInSchema } from '@/app/schemas/auth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { authClient } from '@/lib/auth-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

function Login() {
   const router = useRouter();
   const [isPending, startTransition] = useTransition()
    const form = useForm({
      resolver: zodResolver(singInSchema),
      defaultValues: {
        email: "",
        password: "",
      },
    });

    // singIn - funiton

   function onSubmit(data: z.infer<typeof singInSchema>) {

         startTransition(async()=>{

  try {
      // Better Auth সরাসরি একটা অবজেক্ট রিটার্ন করে যার ভেতর data অথবা error থাকে
      const response = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      });
      
      // Better Auth-এর নিয়ম: যদি এরর না থাকে, তার মানে রিকোয়েস্ট সফল (response.ok এর বদলে এটি ব্যবহার করুন)
      if (!response.error) {
        toast.success("Login successful! Redirecting...");
        router.push("/");
      } else {
        console.error("Signup failed:", response.error);
        form.setError("email", {
          type: "manual",
          message: response.error.message || "Signup failed",
        });
      }
    } catch (error) {
      console.error("Signup error:", error);
      form.setError("email", {
        type: "manual",
        message: error instanceof Error ? error.message : "An error occurred",
      });
    }

        })
  }


  return (
   <Card>
        <CardHeader>
          <CardTitle>Sign-In</CardTitle>
          <CardDescription>Create account to get started</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>Email</FieldLabel>
  
                    <Input aria-invalid={fieldState.invalid} placeholder="***" {...field} />
                    {fieldState.invalid && fieldState.error && (
                      <FieldError>
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field>
                    <FieldLabel>password</FieldLabel>
                    <Input aria-invalid={fieldState.invalid} placeholder="***" {...field} />
                    {fieldState.invalid && fieldState.error && (
                      <FieldError>
                        {fieldState.error.message}
                      </FieldError>
                    )}
                  </Field>
                )}
              />
              <Button disabled={isPending}>{
                isPending?"loading..":"SingIn"
                }</Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
  )
}

export default Login