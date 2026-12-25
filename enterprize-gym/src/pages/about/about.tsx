import Classes from "./style/about.module.css";

import logo from "../../assets/icons/logo.svg";
import profileIcon from "../../assets/icons/profile1.svg";

import { Button } from "../../shared/ui/atoms/button/button";
import { BodyCard } from "../../shared/ui/molcoule/bodyCard/bodyCard";

import { useModal } from "../home/hooks/useModal";
import LoginModal from "../home/components/LoginModal";

import { useNavigate } from "react-router-dom";

import { sendPhoneCodeApi } from "../home/api/sendPhoneCode";
import { verifyCodeApi } from "../home/api/verifyCode";

import ApiErrorModal from "../../shared/api/copmonents/showApiError/ApiErrorModal";

import usePortal from "../../shared/ui/organisms/portalManager/hooks/usePortal";

import { PORTAL_TYPE_ENUM } from "../../shared/ui/organisms/portalManager/enums/portalManagerEnum";
import useAppMutation from "../../shared/api/hooks/apiMutationHook";

export default function AboutPage() {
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

  const { openModal } = useModal({
    content: (
      <LoginModal
        sendPhoneCode={sendPhoneCode}
        verifyCode={verifyCode}
      />
    ),
    title: "ورود ترینر/مربی",
  });

  return (
    <div className={Classes.aboutPage} dir="ltr">
      <div className={Classes.aboutBg} />

      <header className={Classes.header}>
        <div className={Classes.brandWrap}>
          <img
            src={logo}
            alt="My Gym logo"
            className={Classes.logo}
          />

          <span className={Classes.brand}>My Gym</span>
        </div>

        <button
          type="button"
          className={Classes.profileBtn}
          aria-label="Profile"
          onClick={() => navigate("/")}
        >
          <img
            src={profileIcon}
            alt="profile"
            className={Classes.profileIcon}
          />
        </button>
      </header>

      <main className={Classes.sections}>
        <div className={Classes.bodyRow}>
          <BodyCard
            dir="right"
            image="/images/aboutus1.png"
            imageWidth="60%"
            imageHeight="400px"
            imageClassName={Classes.firstImage}
            hideImageOnMobile
            title="Who We Are"
            description="My Gym is more than a place to lift weights — it's a community built on discipline, progress and support. Since day one we've helped members of every level train smarter, stay consistent and reach goals they once thought were out of reach."
          >
            <Button
              variant="primary"
              size="large"
              onClick={openModal}
            >
              Start Now
            </Button>
          </BodyCard>
        </div>

        <div className={Classes.bodyRow}>
          <BodyCard
            dir="left"
            image="/images/aboutus2.png"
            imageWidth="315px"
            imageHeight="210px"
            mobileImage="/images/aboutus1.png"
            mobileImageClassName={Classes.secondImage}
            title="What We Offer"
            description="From modern machines and free weights to group classes and one-on-one coaching — everything you need to train effectively lives under one roof, in a clean, spacious floor plan."
          />
        </div>

        <div className={Classes.bodyRow}>
          <BodyCard
            dir="right"
            image="/images/aboutus3.png"
            imageWidth="300px"
            imageHeight="330px"
            title="Why Choose My Gym"
            mobileImage="/images/aboutus3.png"
            description="Certified coaches, flexible plans and a floor designed around real progress. No crowds, no waiting — just a focused environment that gets you results."
          >
            <Button
              variant="primary"
              size="large"
              onClick={openModal}
            >
              Get Started
            </Button>
          </BodyCard>
        </div>

        <div className={Classes.bodyRow}>
          <BodyCard
            dir="left"
            image="/images/aboutus4.png"
            imageWidth="376px"
            imageHeight="335px"
            mobileImageClassName={Classes.lastImage}
            title="Our Vision"
            mobileImage="/images/aboutus4.png"
            description="We believe fitness should be simple, welcoming and sustainable. Our vision is a gym where everyone — from beginners to athletes — feels at home and keeps coming back."
          >
            <Button
              variant="primary"
              size="large"
              onClick={openModal}
            >
              Log in
            </Button>
          </BodyCard>
        </div>
      </main>
    </div>
  );
}