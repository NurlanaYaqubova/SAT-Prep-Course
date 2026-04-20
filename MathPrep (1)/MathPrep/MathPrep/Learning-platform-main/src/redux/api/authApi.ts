import { createApi, fakeBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
  SendOTPRequest,
  ValidateOTPRequest,
} from "../../types/auth";

const MOCK_OTP = "123456";
const mockUsers: RegisterRequest[] = [];
const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fakeBaseQuery(),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({

    login: builder.mutation<LoginResponse, LoginRequest>({
      queryFn: async () => {
        await delay(600);
        return { data: { token: "mock-jwt-token-xyz" } };
      },
    }),

    register: builder.mutation<RegisterResponse, RegisterRequest>({
      queryFn: async (userData) => {
        await delay(800);
        mockUsers.push(userData);
        return { data: { token: "mock-jwt-register-token-xyz" } };
      },
    }),

    sendOTP: builder.mutation<{ message: string; otp: string }, SendOTPRequest>({
      queryFn: async (data) => {
        await delay(500);
        console.log(`Mock OTP → ${data.userEmail ?? data.email} | Kod: ${MOCK_OTP}`);
        return { data: { message: "Sended", otp: MOCK_OTP } };
      },
    }),

    validateOTP: builder.mutation<{ success: boolean }, ValidateOTPRequest>({
      queryFn: async (data) => {
        await delay(500);
        if (data.otp === MOCK_OTP) {
          return { data: { success: true } };
        }
        return {
          error: { status: 400, data: { message: "OTP kod yanlışdır. Test kodu: 123456" } },
        };
      },
    }),

    // ✅ YENİ — Forgot password: email göndər
    forgotPassword: builder.mutation<{ message: string }, { email: string }>({
      queryFn: async ({ email }) => {
        await delay(1500);
        console.log(`Mock: Şifrə sıfırlama linki göndərildi → ${email}`);
        return { data: { message: "Reset link sent" } };
      },
    }),

    // ✅ YENİ — Reset password: yeni şifrə təyin et
    resetPassword: builder.mutation<{ message: string }, { email: string; password: string; token?: string }>({
      queryFn: async ({ password }) => {
        await delay(1500);
        console.log(`Mock: Şifrə dəyişdirildi → ${password}`);
        return { data: { message: "Password reset successful" } };
      },
    }),

  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useSendOTPMutation,
  useValidateOTPMutation,
  useForgotPasswordMutation,
  useResetPasswordMutation,
} = authApi;