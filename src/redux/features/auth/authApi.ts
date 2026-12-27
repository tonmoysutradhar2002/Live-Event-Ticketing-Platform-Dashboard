import { apiSlice } from "../../api/apiSlice";

export type Role = "customer" | "organizer";

export type User = {
  id: string;
  fullName: string | null;
  email: string;
  role: Role;
};

type Token = { token: string; expires: string };
export type Tokens = { access: Token; refresh: Token };

// Every answer of the backend has this shape
export type ApiResponse<T> = { code: number; message: string; data: { attributes: T } };

type Session = { user: User; tokens: Tokens };

const getAttributes = <T>(response: ApiResponse<T>) => response.data.attributes;

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    signUp: builder.mutation<
      unknown,
      { firstName: string; lastName?: string; email: string; password: string; role: Role }
    >({
      query: (body) => ({ url: "/auth/register", method: "POST", body }),
    }),
    verifyEmail: builder.mutation<Session, { email: string; code: string }>({
      query: (body) => ({ url: "/auth/verify-email", method: "POST", body }),
      transformResponse: getAttributes<Session>,
    }),
    login: builder.mutation<Session, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/login", method: "POST", body }),
      transformResponse: getAttributes<Session>,
    }),
    logout: builder.mutation<unknown, { refreshToken: string }>({
      query: (body) => ({ url: "/auth/logout", method: "POST", body }),
    }),
    forgotPassword: builder.mutation<unknown, { email: string }>({
      query: (body) => ({ url: "/auth/forgot-password", method: "POST", body }),
    }),
    resetPassword: builder.mutation<unknown, { email: string; password: string }>({
      query: (body) => ({ url: "/auth/reset-password", method: "POST", body }),
    }),
  }),
});

export const {
  useSignUpMutation,
  useVerifyEmailMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
