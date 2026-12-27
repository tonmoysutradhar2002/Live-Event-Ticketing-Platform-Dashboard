export const getField = (form: HTMLFormElement, name: string) => String(new FormData(form).get(name) ?? "");

// Only pages of this site, so a link cannot send people to another site after the login
export const getSafePath = (path: string | null) =>
  path && path.startsWith("/") && !path.startsWith("//") && !path.includes("\\") ? path : "/";
