import type { ReactNode } from "react";

type AlertProps = { type?: "error" | "success"; children: ReactNode };

const styles = {
  error: "border-red-700 bg-red-50 text-red-900",
  success: "border-green-700 bg-green-50 text-green-900",
};

// Screen readers read it as soon as it appears
const Alert = ({ type = "error", children }: AlertProps) => (
  <div role={type === "error" ? "alert" : "status"} className={`rounded-md border p-3 ${styles[type]}`}>
    {children}
  </div>
);

export default Alert;
