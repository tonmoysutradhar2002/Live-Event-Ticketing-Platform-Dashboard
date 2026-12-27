import type { InputHTMLAttributes, ReactNode } from "react";

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  name: string;
  children?: ReactNode; // for example a button inside the field
};

const TextField = ({ label, name, children, ...inputProps }: TextFieldProps) => (
  <div>
    <label htmlFor={name} className="font-semibold">
      {label}
    </label>
    <div className="relative mt-1">
      <input
        id={name}
        name={name}
        required
        className="w-full rounded-md border border-gray-500 bg-white p-2.5"
        {...inputProps}
      />
      {children}
    </div>
  </div>
);

export default TextField;
