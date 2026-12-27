"use client";
import { useState } from "react";
import TextField from "./TextField";

type PasswordFieldProps = { label?: string; name?: string; isNew?: boolean };

const PasswordField = ({ label = "Password", name = "password", isNew = false }: PasswordFieldProps) => {
  const [isVisible, setIsVisible] = useState(false);
  return (
    <TextField
      label={label}
      name={name}
      type={isVisible ? "text" : "password"}
      autoComplete={isNew ? "new-password" : "current-password"}
      {...(isNew && {
        minLength: 8,
        pattern: "(?=.*[A-Za-z])(?=.*[0-9]).*",
        title: "At least 8 characters, with a letter and a number",
      })}
    >
      <button
        type="button"
        onClick={() => setIsVisible(!isVisible)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        className="absolute inset-y-0 right-0 px-3 text-sm font-semibold text-brand"
      >
        {isVisible ? "Hide" : "Show"}
      </button>
    </TextField>
  );
};

export default PasswordField;
