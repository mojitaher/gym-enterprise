import type { Dispatch, SetStateAction } from "react";
import type { UseMutationResult } from "@tanstack/react-query";

import type { USER_AUTH_STEP } from "../types/authStep";

import type { SendPhoneCodeRequest } from "../api/interfaces/sendPhoneCodeRequest";
import type { SendPhoneCodeResponse } from "../api/interfaces/sendPhoneCodeResponse";

import type { VerifyCodeRequest } from "../api/interfaces/verifyCodeRequest";
import type { VerifyCodeResponse } from "../api/interfaces/verifyCodeResponse";

export interface LoginModalHandlersDeps {
  setStep: Dispatch<SetStateAction<USER_AUTH_STEP>>;
  setPhone: Dispatch<SetStateAction<string>>;
  phone: string;

  sendPhoneCode: UseMutationResult<
    SendPhoneCodeResponse,
    Error,
    SendPhoneCodeRequest
  >;

  verifyCode: UseMutationResult<
    VerifyCodeResponse,
    Error,
    VerifyCodeRequest
  >;
}