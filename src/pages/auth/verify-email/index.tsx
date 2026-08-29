import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useVerifyEmailMutation } from "@/features/auth/auth-hooks";


const VerifyEmail = () => {
  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const verifyMutation = useVerifyEmailMutation();

  useEffect(() => {
    if (!token) return;

    verifyMutation.mutate(token);
  }, [token]);

  if (!token) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Invalid verification link</CardTitle>

            <CardDescription>
              This verification link is missing a token.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Button asChild className="w-full">
              <Link to="/login">
                Go to Login
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  if (verifyMutation.isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Verifying your email...</CardTitle>

            <CardDescription>
              Please wait while we verify your email address.
            </CardDescription>
          </CardHeader>
        </Card>
      </main>
    );
  }

  if (verifyMutation.isSuccess) {
    return (
      <main className="flex min-h-screen items-center justify-center px-6">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Email verified 🎉</CardTitle>

            <CardDescription>
              Your email has been verified successfully.
              You can now sign in to your account.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Button asChild className="w-full">
              <Link to="/login">
                Continue to Login
              </Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Verification failed</CardTitle>

          <CardDescription>
            {verifyMutation.error?.message ??
              "This verification link is invalid or has expired."}
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-3">
          <Button asChild className="w-full">
            <Link to="/login">
              Go to Login
            </Link>
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              verifyMutation.mutate(token);
            }}
            className="w-full"
          >
            Try Again
          </Button>
        </CardContent>
      </Card>
    </main>
  );
};

export default VerifyEmail;