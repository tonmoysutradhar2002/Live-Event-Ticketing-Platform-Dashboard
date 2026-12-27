"use client";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Alert from "@/Components/Form/Alert";
import PasswordField from "@/Components/Form/PasswordField";
import SubmitButton from "@/Components/Form/SubmitButton";
import TextField from "@/Components/Form/TextField";
import { useLoginMutation } from "@/redux/features/auth/authApi";
import { getErrorMessage } from "@/utils/errors";
import { getField, getSafePath } from "@/utils/forms";
import { saveSession } from "@/utils/session";

export default function LoginPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [login, { isLoading, error }] = useLoginMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { data } = await login({ email: getField(form, "email"), password: getField(form, "password") });
    if (data) {
      saveSession(data.tokens.access.token, data.tokens.refresh.token);
      router.replace(getSafePath(params.get("next")));
    }
  };

  return (
    <>
      <h1 className="text-center text-3xl font-semibold">Log in</h1>
      {params.get("reset") && <Alert type="success">Your password is changed. Please log in.</Alert>}
      {error && <Alert>{getErrorMessage(error)}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <TextField label="Email" name="email" type="email" autoComplete="email" />
        <PasswordField />
        <SubmitButton label="Log in" isLoading={isLoading} />
      </form>
      <div className="flex justify-between">
        <Link href="/forgot-password" className="text-blue-800 underline">
          Forgot password?
        </Link>
        <Link href="/signup-step" className="text-blue-800 underline">
          Create an account
        </Link>
      </div>
    </>
  );
}
