import Classes from "./style/home.module.css";

import { Button } from "../../shared/ui/atoms/button/button";

import profileIcon from "../../assets/icons/profile1.svg";
import documentIcon from "../../assets/icons/documentAlign.svg";

import { useNavigate } from "react-router-dom";
import { useModal } from "./hooks/useModal";

import AuthModal from "./components/AuthModal";
import LoginModal from "./components/LoginModal";
import { sendPhoneCodeApi } from "./api/sendPhoneCode";
import { verifyCodeApi } from "./api/verifyCode";

import ApiErrorModal from "../../shared/api/copmonents/showApiError/ApiErrorModal";

import usePortal from "../../shared/ui/organisms/portalManager/hooks/usePortal";

import { PORTAL_TYPE_ENUM } from "../../shared/ui/organisms/portalManager/enums/portalManagerEnum";
import useAppMutation from "../../shared/api/hooks/apiMutationHook";

export default function HomePage() {
  const navigate = useNavigate();

  const { addPortalComponent } = usePortal();

  const handleApiError = (error: Error) => {
  addPortalComponent({
    type: PORTAL_TYPE_ENUM.API_ERROR,
    props: {
      children: (closeModal) => (
        <ApiErrorModal
          message={error.message}
          closeModal={closeModal}
        />
      ),
    },
  });
};

  const sendPhoneCode = useAppMutation({
    mutationFn: sendPhoneCodeApi,
    onAppError: handleApiError,
  });

  const verifyCode = useAppMutation({
    mutationFn: verifyCodeApi,
    onAppError: handleApiError,
  });

  const { openModal: openLoginModal } = useModal({
    content: (
      <LoginModal
        sendPhoneCode={sendPhoneCode}
        verifyCode={verifyCode}
      />
    ),
    title: "ورود ترینر/مربی",
  });

  const { openModal: openManagerModal } = useModal({
    content: (closeModal) => (
      <AuthModal
        onSignupClick={() => {
          closeModal();
          navigate("/signup");
        }}
      />
    ),
    title: "مدیریت باشگاه",
  });

  return (
    <div className={Classes.homePage} dir="ltr">
      <div className={Classes.bgImage} />

      <div className={Classes.layeredBg} />

      <div className={Classes.content}>
        <h1 className={Classes.title}>My Gym</h1>

        <p className={Classes.description}>
          Manage your gym with ease. Streamline workout, member management,
          nutrition plan, and payment all in one powerful platform.
        </p>

        <div className={Classes.actions}>
          <Button
            variant="secondary"
            size="large"
            startIcon={<img src={profileIcon} alt="profileicon" />}
            onClick={openLoginModal}
          >
            Log In
          </Button>

          <Button
            variant="secondary"
            size="large"
            onClick={openManagerModal}
          >
            Sign up your gym
          </Button>

          <Button
            variant="primary"
            size="large"
            startIcon={<img src={documentIcon} alt="about" />}
            onClick={() => navigate("/aboutus")}
          >
            About Us
          </Button>
        </div>

        <p
          className={Classes.adminLink}
          onClick={() => navigate("/superadmin-login")}
        >
          Administrator Login
        </p>
      </div>
    </div>
  );
}