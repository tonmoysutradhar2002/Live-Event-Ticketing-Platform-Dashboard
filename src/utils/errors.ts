const isTakenSeat = (violation: unknown) =>
  typeof violation === "object" && violation !== null && "rule" in violation && violation.rule === "SEAT_TAKEN";

const hasMessage = (value: unknown): value is { message: string } =>
  typeof value === "object" && value !== null && "message" in value && typeof value.message === "string";

// No answer came back, so we do not know if the server did it or not
export const isNetworkError = (error: unknown) =>
  typeof error === "object" && error !== null && "status" in error && error.status === "FETCH_ERROR";

// A message that can be shown to the user, for any error of an API call
export const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null) {
    if ("data" in error && hasMessage(error.data)) {
      return error.data.message;
    }
  }
  if (isNetworkError(error)) {
    return "The server cannot be reached. Please check your connection and try again.";
  }
  return "Something went wrong. Please try again.";
};

// The messages to show after a refused hold: one for every broken seat rule, or the message of the error itself.
// Without the taken seats, because the seat map already tells which ones are gone.
export const getHoldErrors = (error: unknown): string[] => {
  const data = typeof error === "object" && error !== null && "data" in error ? error.data : null;
  if (typeof data === "object" && data !== null && "violations" in data && Array.isArray(data.violations)) {
    return data.violations.filter((violation) => !isTakenSeat(violation)).filter(hasMessage).map(({ message }) => message);
  }
  return [getErrorMessage(error)];
};
