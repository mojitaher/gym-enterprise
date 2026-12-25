import { useState } from "react";

import PhoneLoginModal from "./phoneloginmodal";
import VerifyModal from "./verifyModal";

import { USER_AUTH_STEP_ENUM } from "../enums/authStep";

import type { USER_AUTH_STEP } from "../types/authStep";

import { createLoginModalHandlers } from "../handlers/loginModalHandlers";
import type { LoginModalProps } from "../interfaces/loginModalPrps";

export default function LoginModal({
  sendPhoneCode,
  verifyCode,
}: LoginModalProps) {

  const [step, setStep] = useState<USER_AUTH_STEP>(
    USER_AUTH_STEP_ENUM.phone_login
  );

  const [phone, setPhone] = useState("");

  const {
    handlePhoneSubmit,
    handleVerifySubmit,
    handleBack,
  } = createLoginModalHandlers({
    setStep,
    setPhone,
    phone,
    sendPhoneCode,
    verifyCode,
  });

  if (step === USER_AUTH_STEP_ENUM.phone_login) {
    return (
      <PhoneLoginModal
        onSubmit={handlePhoneSubmit}
        isLoading={sendPhoneCode.isPending}
      />
    );
  }

  return (
    <VerifyModal
      expiresIn={sendPhoneCode.data?.data?.expiresIn ?? 0}
      onBack={handleBack}
      isVerifying={verifyCode.isPending}
      onSubmit={handleVerifySubmit}
    />
  );
}