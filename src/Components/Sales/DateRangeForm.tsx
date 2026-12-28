import type { FormEvent } from "react";
import TextField from "@/Components/Form/TextField";
import type { DateRange } from "@/redux/features/reports/reportsApi";
import { getField } from "@/utils/forms";

type DateRangeFormProps = { range: DateRange; onChange: (range: DateRange) => void };

const DateRangeForm = ({ range, onChange }: DateRangeFormProps) => {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    onChange({ from: getField(form, "from"), to: getField(form, "to") });
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-2 items-end gap-3 sm:flex">
      <TextField label="From" name="from" type="date" defaultValue={range.from} />
      <TextField label="To" name="to" type="date" defaultValue={range.to} />
      <button
        type="submit"
        className="col-span-2 rounded-md bg-brand px-6 py-3 font-semibold text-white hover:bg-purple-950"
      >
        Show
      </button>
    </form>
  );
};

export default DateRangeForm;
