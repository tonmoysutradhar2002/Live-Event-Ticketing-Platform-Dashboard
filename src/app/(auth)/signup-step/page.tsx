import Link from "next/link";
import { MdEvent, MdPerson } from "react-icons/md";

const roles = [
  { role: "customer", title: "Customer", text: "Choose seats and buy tickets", Icon: MdPerson },
  { role: "organizer", title: "Organizer", text: "See the sales of your events", Icon: MdEvent },
];

export default function SignUpStepPage() {
  return (
    <>
      <h1 className="text-center text-3xl font-semibold">Create an account</h1>
      <p className="text-center text-gray-700">How do you want to use it?</p>
      {roles.map(({ role, title, text, Icon }) => (
        <Link
          key={role}
          href={`/signup?role=${role}`}
          className="flex items-center gap-4 rounded-xl bg-brand p-5 text-white hover:bg-purple-950"
        >
          <Icon aria-hidden className="shrink-0 text-3xl" />
          <span>
            <span className="block text-lg font-semibold">{title}</span>
            <span className="text-sm">{text}</span>
          </span>
        </Link>
      ))}
      <p className="text-center">
        <Link href="/login" className="text-blue-800 underline">
          I already have an account
        </Link>
      </p>
    </>
  );
}
