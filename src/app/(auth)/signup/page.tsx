"use client";
import type { FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Alert from "@/Components/Form/Alert";
import PasswordField from "@/Components/Form/PasswordField";
import SubmitButton from "@/Components/Form/SubmitButton";
import TextField from "@/Components/Form/TextField";
import { useSignUpMutation } from "@/redux/features/auth/authApi";
import { getErrorMessage } from "@/utils/errors";
import { getField } from "@/utils/forms";

export default function SignUpPage() {
  const router = useRouter();
  const role = useSearchParams().get("role") === "organizer" ? "organizer" : "customer";
  const [signUp, { isLoading, error }] = useSignUpMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const email = getField(form, "email");
    const fullName = getField(form, "name").trim();
    const [firstName = "", ...otherNames] = fullName.split(/\s+/);

    const result = await signUp({
      firstName,
      lastName: otherNames.join(" ") || undefined,
      fullName,
      email,
      password: getField(form, "password"),
      role,
    });
    if (!result.error) {
      router.push(`/verify-otp?email=${encodeURIComponent(email)}`);
    }
  };

  return (
    <>
      <h1 className="text-center text-3xl font-semibold">Sign up as {role}</h1>
      {error && <Alert>{getErrorMessage(error)}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <TextField label="Full name" name="name" autoComplete="name" pattern=".*\S.*" title="Your name" />
        <TextField label="Email" name="email" type="email" autoComplete="email" />
        <PasswordField isNew />
        <p className="text-sm text-gray-700">At least 8 characters, with a letter and a number.</p>
        <SubmitButton label="Sign up" isLoading={isLoading} />
      </form>
      <p className="text-center">
        <Link href="/login" className="text-blue-800 underline">
          I already have an account
        </Link>
      </p>
    </>
  );
}
