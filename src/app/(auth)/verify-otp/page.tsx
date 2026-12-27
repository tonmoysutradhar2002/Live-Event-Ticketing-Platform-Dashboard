"use client";
import { useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import OTPInput from "react-otp-input";
import Alert from "@/Components/Form/Alert";
import SubmitButton from "@/Components/Form/SubmitButton";
import { useVerifyEmailMutation } from "@/redux/features/auth/authApi";
import { getErrorMessage } from "@/utils/errors";
import { saveSession } from "@/utils/session";

const CODE_LENGTH = 6;

// Used after the sign up, and with ?reset=1 before a new password
export default function VerifyOtpPage() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const isReset = params.get("reset") !== null;
  const [code, setCode] = useState("");
  const [verifyEmail, { isLoading, error }] = useVerifyEmailMutation();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const { data } = await verifyEmail({ email, code });
    if (!data) {
      return;
    }
    if (isReset) {
      router.push(`/update-password?email=${encodeURIComponent(email)}`);
    } else {
      saveSession(data.tokens.access.token, data.tokens.refresh.token);
      router.replace("/");
    }
  };

  return (
    <>
      <h1 className="text-center text-3xl font-semibold">Check your email</h1>
      <p className="text-center text-gray-700">
        We sent a {CODE_LENGTH}-digit code to <strong className="break-words">{email}</strong>
      </p>
      {error && <Alert>{getErrorMessage(error)}</Alert>}
      <form onSubmit={handleSubmit} className="space-y-5">
        <OTPInput
          value={code}
          onChange={setCode}
          numInputs={CODE_LENGTH}
          inputType="tel"
          shouldAutoFocus
          containerStyle={{ justifyContent: "space-between" }}
          renderInput={(props) => (
            <input
              {...props}
              style={undefined}
              className="h-12 w-11 rounded-md border border-gray-500 bg-white text-center text-xl"
            />
          )}
        />
        <SubmitButton label="Verify" isLoading={isLoading} disabled={code.length < CODE_LENGTH} />
      </form>
    </>
  );
}
