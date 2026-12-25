import { USER_AUTH_STEP_ENUM } from "../enums/authStep";

import type { USER_AUTH_STEP } from "../types/authStep";

import type { SendPhoneCodeRequest } from "../api/interfaces/sendPhoneCodeRequest";
import type { SendPhoneCodeResponse } from "../api/interfaces/sendPhoneCodeResponse";

import type { VerifyCodeRequest } from "../api/interfaces/verifyCodeRequest";
import type { VerifyCodeResponse } from "../api/interfaces/verifyCodeResponse";

import type { UseMutationResult } from "@tanstack/react-query";

interface LoginModalHandlersDeps {
  setStep: React.Dispatch<React.SetStateAction<USER_AUTH_STEP>>;
  setPhone: React.Dispatch<React.SetStateAction<string>>;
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

export const createLoginModalHandlers = ({
  setStep,
  setPhone,
  phone,
  sendPhoneCode,
  verifyCode,
}: LoginModalHandlersDeps) => {

  const handlePhoneSubmit = (submittedPhone: string) => {
    setPhone(submittedPhone);

    sendPhoneCode.mutate({
      phone: submittedPhone,
    });
  };

  const handleVerifySubmit = (code: string) => {
    verifyCode.mutate({
      phone,
      code,
    });
  };

  const handleBack = () => {
    setStep(USER_AUTH_STEP_ENUM.phone_login);
  };

  return {
    handlePhoneSubmit,
    handleVerifySubmit,
    handleBack,
  };
};