import Alert from "@/Components/Form/Alert";
import { getErrorMessage } from "@/utils/errors";

type LoadErrorProps = { error: unknown; isRetrying: boolean; onRetry: () => void };

const LoadError = ({ error, isRetrying, onRetry }: LoadErrorProps) => (
  <Alert>
    <p>{getErrorMessage(error)}</p>
    <button type="button" onClick={onRetry} disabled={isRetrying} className="mt-2 font-semibold underline">
      {isRetrying ? "Please wait..." : "Try again"}
    </button>
  </Alert>
);

export default LoadError;
