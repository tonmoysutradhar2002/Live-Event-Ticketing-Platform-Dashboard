import { useId, type ReactNode } from "react";

const Card = ({ title, children }: { title: string; children: ReactNode }) => {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="min-w-0 space-y-3 rounded-md border border-gray-400 p-4">
      <h2 id={titleId} className="text-lg font-semibold">
        {title}
      </h2>
      {children}
    </section>
  );
};

export default Card;
