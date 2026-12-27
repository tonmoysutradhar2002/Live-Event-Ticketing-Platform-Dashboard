type SubmitButtonProps = { label: string; isLoading: boolean; disabled?: boolean };

const SubmitButton = ({ label, isLoading, disabled = false }: SubmitButtonProps) => (
  <button
    type="submit"
    disabled={isLoading || disabled}
    className="w-full rounded-md bg-brand p-3 font-semibold text-white hover:bg-purple-950 disabled:opacity-60"
  >
    {isLoading ? "Please wait..." : label}
  </button>
);

export default SubmitButton;
