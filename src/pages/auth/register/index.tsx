import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import {
  registerSchema,
  type RegisterFormValues,
} from "@/schema/auth/auth-schema";

import { useRegisterMutation } from "@/features/auth/auth-hooks";

import { useState } from "react";

const Register = () => {
  const navigate = useNavigate();

  const registerUser = useRegisterMutation();

  const [showSuccess, setShowSuccess] = useState(false);

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = (values: RegisterFormValues) => {
    registerUser.mutate(values, {
      onSuccess: () => {
        setShowSuccess(true);
      },
    });
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate("/login");
  };

  return (
    <>
      <main className="min-h-screen bg-white px-6">
        <div className="flex min-h-screen items-center justify-center">
          <Card className="w-full max-w-md border border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-2xl">
                Create your account
              </CardTitle>

              <CardDescription>
                Create an account to start building surveys.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-5"
                >
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>

                        <FormControl>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            {...field}
                          />
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>

                        <FormControl>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            {...field}
                          />
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Confirm Password
                        </FormLabel>

                        <FormControl>
                          <Input
                            type="password"
                            placeholder="••••••••"
                            {...field}
                          />
                        </FormControl>

                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {registerUser.isError && (
                    <p className="text-sm text-red-500">
                      {registerUser.error instanceof Error
                        ? registerUser.error.message
                        : "Unable to register user."}
                    </p>
                  )}

                  <Button
                    type="submit"
                    className="w-full rounded-sm bg-blue-600 text-white hover:bg-blue-700"
                    disabled={registerUser.isPending}
                  >
                    {registerUser.isPending
                      ? "Creating account..."
                      : "Create account"}
                  </Button>
                </form>
              </Form>

              <p className="mt-6 text-center text-sm text-slate-500">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-medium text-blue-600 hover:text-blue-700"
                >
                  Sign in
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </main>

      <Dialog
        open={showSuccess}
        onOpenChange={setShowSuccess}
      >
        <DialogContent className="sm:max-w-md bg-white">
          <DialogHeader>
            <DialogTitle>
              Account created successfully
            </DialogTitle>

            <DialogDescription>
              Your account has been created. We've sent a
              verification email to your email address.
              Please verify your email before signing in.
            </DialogDescription>
          </DialogHeader>

          <Button
            onClick={handleSuccessClose}
            className="w-full bg-blue-600 text-white hover:bg-blue-700"
          >
            Go to Login
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Register;