import type { UseMutationResult } from "@tanstack/react-query";

import type { SendPhoneCodeRequest } from "../api/interfaces/sendPhoneCodeRequest";
import type { SendPhoneCodeResponse } from "../api/interfaces/sendPhoneCodeResponse";

import type { VerifyCodeRequest } from "../api/interfaces/verifyCodeRequest";
import type { VerifyCodeResponse } from "../api/interfaces/verifyCodeResponse";

export interface LoginModalProps {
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