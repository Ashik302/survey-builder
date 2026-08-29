import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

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

import { Input } from "@/components/ui/input";
import {
  loginSchema,
  type LoginFormValues,
} from "@/schema/auth/auth-schema";

import { useLoginMutation } from "@/features/auth/auth-hooks";

const Login = () => {
  const navigate = useNavigate();
  const loginUser = useLoginMutation();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: LoginFormValues) => {
    loginUser.mutate(values, {
      onSuccess: (data) => {
        localStorage.setItem(
          "access_token",
          data?.token,
        );

        navigate("/admin");
      },

      onError: () => {
        form.setError("root", {
          type: "manual",
          message:
            "Unable to sign in. Please check your email and password and try again.",
        });
      },
    });
  };

  useEffect(() => {
    const token =
      localStorage.getItem("access_token");

    if (token) {
      navigate("/admin", {
        replace: true,
      });
    }
  }, [navigate]);

  return (
    <main className="min-h-screen bg-white px-6">
      <div className="flex min-h-screen items-center justify-center">
        <Card className="w-full max-w-md border-1/2 border-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-2xl">
              Welcome back
            </CardTitle>

            <CardDescription>
              Sign in to manage your surveys.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-5"
              >
                {form.formState.errors.root && (
                  <div className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
                    {
                      form.formState.errors.root
                        .message
                    }
                  </div>
                )}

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
                      <FormLabel>
                        Password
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

                <Button
                  type="submit"
                  className="w-full rounded-sm bg-blue-600 text-white hover:bg-blue-700"
                  disabled={loginUser.isPending}
                >
                  {loginUser.isPending
                    ? "Signing in..."
                    : "Sign in"}
                </Button>
              </form>
            </Form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-medium text-blue-600 hover:text-blue-700"
              >
                Create one
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
};

export default Login;