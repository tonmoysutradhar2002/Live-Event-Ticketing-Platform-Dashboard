import { apiSlice } from "../../api/apiSlice";
import { getAttributes, type ApiResponse, type Tokens } from "../../api/types";

export type Role = "customer" | "organizer";

export type User = {
  id: string;
  fullName: string | null;
  email: string;
  role: Role;
};

type Session = { user: User; tokens: Tokens };
type SignUpBody = {
  firstName: string;
  lastName?: string;
  fullName: string;
  email: string;
  password: string;
  role: Role;
};

const authApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query<User, void>({
      query: () => "/users/self/in",
      transformResponse: (response: ApiResponse<{ user: User }>) => getAttributes(response).user,
    }),
    signUp: builder.mutation<unknown, SignUpBody>({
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
  useGetProfileQuery,
  useSignUpMutation,
  useVerifyEmailMutation,
  useLoginMutation,
  useLogoutMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;
