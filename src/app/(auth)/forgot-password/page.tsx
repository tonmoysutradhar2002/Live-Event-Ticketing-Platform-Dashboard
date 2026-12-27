"use client";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Alert from "@/Components/Form/Alert";
import SubmitButton from "@/Components/Form/SubmitButton";
import TextField from "@/Components/Form/TextField";
import { useForgotPasswordMutation } from "@/redux/features/auth/authApi";
import { getErrorMessage } from "@/utils/errors";
import { getField } from "@/utils/forms";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [forgotPassword, { isLoading, error }] = useForgotPasswordMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = getField(event.currentTarget, "email");
    const result = await forgotPassword({ email });
    if (!result.error) {
      router.push(`/verify-otp?reset=1&email=${encodeURIComponent(email)}`);
    }
  };

  return (
    <>
      <h1 className="text-center text-3xl font-semibold">Forgot password?</h1>
      <p className="text-center text-gray-700">Enter your email and we send you a code.</p>
      {error && <Alert>{getErrorMessage(error)}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <TextField label="Email" name="email" type="email" autoComplete="email" />
        <SubmitButton label="Send code" isLoading={isLoading} />
      </form>
      <p className="text-center">
        <Link href="/login" className="text-blue-800 underline">
          Back to log in
        </Link>
      </p>
    </>
  );
}
