const hasMessage = (value: unknown): value is { message: string } =>
  typeof value === "object" && value !== null && "message" in value && typeof value.message === "string";

// A message that can be shown to the user, for any error of an API call
export const getErrorMessage = (error: unknown): string => {
  if (typeof error === "object" && error !== null) {
    if ("data" in error && hasMessage(error.data)) {
      return error.data.message;
    }
    if ("status" in error && error.status === "FETCH_ERROR") {
      return "The server cannot be reached. Please check your connection and try again.";
    }
  }
  return "Something went wrong. Please try again.";
};
