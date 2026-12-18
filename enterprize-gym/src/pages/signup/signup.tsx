import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Stepper } from "../../shared/ui/molcoule/stepper/stepper";

import { SIGNUP_STEP_ENUM } from "./enums/signupStep";
import { SIGNUP_STEPS, STEPPER_STEPS } from "./constants/signupSteps";

import type { SIGNUP_STEP } from "./types/signupStep";
import type { GymInfo } from "./types/gymInfo";
import type { ManagerInfo } from "./types/managerInfo";

import type SUBSCRIPTION_CARD_PROPS_INTERFACE from "../../entities/subscriptionCard/ui/interfaces/subscriptionCardPropsInterface";

import GymInfoStep from "./components/signup/GymInfoStep";
import ManagerInfoStep from "./components/signup/ManagerInfoStep";
import SignupSuccessStep from "./components/signup/SignupSuccessStep";
import SubscriptionPlans from "./components/signup/subscriptionPlan";

import { handleGymInfoSubmit } from "./handlers/handleGymInfoSubmit";
import { handleManagerInfoSubmit } from "./handlers/handleManagerInfoSubmit";
import { handleBack } from "./handlers/handleBack";
import { handleBackToLogin } from "./handlers/handleBackToLogin";
import { handleSubscriptionPlanSubmit } from "./handlers/handlePlanInfo";

import { useRegistrationId } from "./hooks/useRegistrationId";
import { useUpdateOwner } from "./hooks/useUpdateOwner";
import { useSubmitPlan } from "./hooks/useSubmitPlan";
import { useGetPlans } from "./hooks/useGetPlans";
import { useRegisterGym } from "./hooks/useRegesterGyms";
import { useRegisterOwner } from "./hooks/useRegesterOwner";

// ---- Toast (مسیرها را با ساختار پروژه‌ات چک کن) ----
// 
// 
import usePortal from "../../shared/ui/organisms/portalManager/hooks/usePortal";
import { PORTAL_TYPE_ENUM } from "../../shared/ui/organisms/portalManager/enums/portalManagerEnum";
import { TOAST_MESSAGE_ENUM } from "../../shared/ui/atoms/toast/enums/toastMessageEnum";
import type { TOAST_MESSAGE_TYPE } from "../../shared/ui/atoms/toast/types/toastMessageType";

import Classes from "./style/signup.module.css";
import { registerPayment } from "./api/signupApi";

const EMPTY_MANAGER_INFO: ManagerInfo = {
  firstName: "",
  lastName: "",
  username: "",
  phone: "",
  pass: "",
  confirmPass: "",
};

const EMPTY_GYM_INFO: GymInfo = {
  name: "",
  phone: "",
  address: "",
  city: "",
  description: "",
};

export default function SignupPage() {
  const [currentStep, setCurrentStep] = useState(0);

  const [completedSteps, setCompletedSteps] = useState<Set<SIGNUP_STEP>>(
    new Set()
  );

  const [gymData, setGymData] = useState<GymInfo | null>(null);
  const [managerData, setManagerData] = useState<ManagerInfo | null>(null);

  const [selectedPlan, setSelectedPlan] =
    useState<SUBSCRIPTION_CARD_PROPS_INTERFACE | null>(null);

  const { registrationId, saveRegistrationId } = useRegistrationId();
const [isPaymentLoading, setIsPaymentLoading] = useState(false);
  const navigate = useNavigate();

  // Toast

  const { addPortalComponent } = usePortal();

  const showToast = (message: TOAST_MESSAGE_TYPE) => {
    addPortalComponent({
      type: PORTAL_TYPE_ENUM.TOAST,
      props: { message },
    });
  };

  // React Query Hooks

  const registerOwnerMutation = useRegisterOwner();
  const updateOwnerMutation = useUpdateOwner();
  const registerGymMutation = useRegisterGym();
  const submitPlanMutation = useSubmitPlan();

  const plansQuery = useGetPlans();

  const apiPlans = plansQuery.data?.data ?? [];

  const plans: SUBSCRIPTION_CARD_PROPS_INTERFACE[] = apiPlans.map(
    (plan, index) => ({
      planNumber: index + 1,
      planName: plan.name,
      bestFor: plan.description,
      coach: `Up to ${plan.maxCoaches} Coaches`,
      trainee: `Up to ${plan.maxAthletes ?? "Unlimited"} Athletes`,
      duration: `${plan.durationInDays} Days`,
      price: `${Number(plan.priceToman).toLocaleString("fa-IR")} تومان`,
    })
  );


  const handleManagerSubmit = async (data: ManagerInfo) => {
    try {
      await handleManagerInfoSubmit({
        data,
        registrationId,
        isEditing:
          completedSteps.has(SIGNUP_STEP_ENUM.managerInfo) ||
          Boolean(registrationId),

        registerOwner: (body) => registerOwnerMutation.mutateAsync(body),

        updateOwner: (id, body) =>
          updateOwnerMutation.mutateAsync({
            registrationId: id,
            body,
          }),

        setRegistrationId: saveRegistrationId,
        setManagerData,
        setCompletedSteps,
        setCurrentStep,
      });

      showToast(TOAST_MESSAGE_ENUM.OwnerRegisterSuccess);
    } catch (error) {
      console.error(error);
      showToast(TOAST_MESSAGE_ENUM.OwnerRegisterError);
    }
  };

  // ثبت اطلاعات باشگاه

  const handleGymSubmit = async (data: GymInfo) => {
    try {
      await handleGymInfoSubmit({
        data,
        registrationId,
        registerGym: (id, body) =>
          registerGymMutation.mutateAsync({
            registrationId: id,
            body,
          }),
        setGymData,
        setCompletedSteps,
        setCurrentStep,
      });

      showToast(TOAST_MESSAGE_ENUM.GymRegisterSuccess);
    } catch (error) {
      console.error(error);
      showToast(TOAST_MESSAGE_ENUM.GymRegisterError);
    }
  };


 
const handlePlanSubmit = async (plan: SUBSCRIPTION_CARD_PROPS_INTERFACE) => {
  const apiPlan = apiPlans[plan.planNumber - 1];

  if (!apiPlan || !registrationId) {
    showToast(TOAST_MESSAGE_ENUM.IncompleteInformation);
    return;
  }

  setIsPaymentLoading(true);

  try {
    // مرحله اول: ثبت پلن
    await handleSubscriptionPlanSubmit({
      data: plan,
      planId: apiPlan.id,
      registrationId,
      submitPlan: (id, body) =>
        submitPlanMutation.mutateAsync({ registrationId: id, body }),
      setSelectedPlan,
      setCompletedSteps,
    });

    // مرحله دوم: ایجاد درخواست پرداخت
    const paymentResponse = await registerPayment(registrationId);

    // ذخیره اطلاعات برای صفحه موفقیت (پسورد ذخیره نمی‌شود)
    sessionStorage.setItem(
      "signup_snapshot",
      JSON.stringify({
        gymData,
        managerData: managerData
          ? {
              firstName: managerData.firstName,
              lastName: managerData.lastName,
              username: managerData.username,
              phone: managerData.phone,
            }
          : null,
        planData: plan,
      })
    );

    // مرحله سوم: انتقال به درگاه زرین‌پال
    window.location.href = paymentResponse.data.paymentUrl;
  } catch (error) {
    console.error("Payment Error:", error);
    showToast(TOAST_MESSAGE_ENUM.PlanSubmitError);
    setIsPaymentLoading(false); // فقط در خطا؛ در حالت موفق صفحه ریدایرکت می‌شود
  }
};

  const renderStepContent = () => {
    switch (SIGNUP_STEPS[currentStep]) {
      case SIGNUP_STEP_ENUM.managerInfo:
        return (
          <ManagerInfoStep
            initialValues={managerData ?? EMPTY_MANAGER_INFO}
            onBack={() => handleBackToLogin({ navigate })}
            onSubmit={handleManagerSubmit}
            isSubmitting={
              registerOwnerMutation.isPending ||
              updateOwnerMutation.isPending
            }
            error={
              registerOwnerMutation.error?.message ||
              updateOwnerMutation.error?.message
            }
          />
        );

      case SIGNUP_STEP_ENUM.gymInfo:
        return (
          <GymInfoStep
            initialValues={gymData ?? EMPTY_GYM_INFO}
            onBack={() => handleBack({ currentStep, setCurrentStep })}
            onSubmit={handleGymSubmit}
            isSubmitting={registerGymMutation.isPending}
            error={registerGymMutation.error?.message}
          />
        );

      case SIGNUP_STEP_ENUM.plan:
        return (
          <SubscriptionPlans
            plans={plans}
            onBack={() => handleBack({ currentStep, setCurrentStep })}
            onSubmit={handlePlanSubmit}
            isLoading={plansQuery.isLoading}
            isSubmitting={submitPlanMutation.isPending || isPaymentLoading}
            error={
              plansQuery.error?.message ||
              submitPlanMutation.error?.message
            }
          />
        );

      case SIGNUP_STEP_ENUM.success:
        return (
          <SignupSuccessStep
            gymData={gymData}
            managerData={managerData}
            planData={selectedPlan}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className={Classes.signupPage}>
      <div className={Classes.container}>
        <Stepper
          steps={STEPPER_STEPS}
          currentStep={currentStep}
          completedSteps={completedSteps}
        />

        <div className={Classes.content}>{renderStepContent()}</div>
      </div>
    </div>
  );
}
