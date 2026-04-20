// Login types
export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
}

// Register types
export interface RegisterResponse {
  token: string;
}

export interface RegisterRequest {
  name: string;
  surname: string;
  fatherName: string;
  birthDate: string;
  email: string;
  password: string;
  currentLevel: string;
  typeOfUser: string;
  phoneNumber: string;
}

// OTP types
export interface SendOTPRequest {
  userEmail?: string;
  email?: string;
}

export interface ValidateOTPRequest {
  userEmail: string;
  otp: string;
}

// User type
export interface User {
  id?: string;
  name: string;
  surname: string;
  fatherName: string;
  birthDate: string;
  email: string;
  currentLevel: string;
  typeOfUser: string;
  phoneNumber: string;
}
