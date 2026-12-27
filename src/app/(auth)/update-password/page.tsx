"use client";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Alert from "@/Components/Form/Alert";
import PasswordField from "@/Components/Form/PasswordField";
import SubmitButton from "@/Components/Form/SubmitButton";
import { useResetPasswordMutation } from "@/redux/features/auth/authApi";
import { getErrorMessage } from "@/utils/errors";
import { getField } from "@/utils/forms";

export default function UpdatePasswordPage() {
  const router = useRouter();
  const email = useSearchParams().get("email") ?? "";
  const [isDifferent, setIsDifferent] = useState(false);
  const [resetPassword, { isLoading, error }] = useResetPasswordMutation();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const password = getField(form, "password");
    if (password !== getField(form, "confirmPassword")) {
      setIsDifferent(true);
      return;
    }
    setIsDifferent(false);
    const result = await resetPassword({ email, password });
    if (!result.error) {
      router.replace("/login?reset=1");
    }
  };

  return (
    <>
      <h1 className="text-center text-3xl font-semibold">New password</h1>
      {isDifferent && <Alert>The two passwords are different.</Alert>}
      {!isDifferent && error && <Alert>{getErrorMessage(error)}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <PasswordField label="New password" isNew />
        <PasswordField label="Repeat the password" name="confirmPassword" isNew />
        <SubmitButton label="Save" isLoading={isLoading} />
      </form>
    </>
  );
}
