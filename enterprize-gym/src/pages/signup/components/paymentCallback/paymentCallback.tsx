// import { useEffect, useRef, useState } from "react";
// import { useNavigate, useSearchParams } from "react-router-dom";




// import Classes from "../../style/signup.module.css";
// import type { GymInfo } from "../../types/gymInfo";
// import type { ManagerInfo } from "../../types/managerInfo";
// import type SUBSCRIPTION_CARD_PROPS_INTERFACE from "../../../../entities/subscriptionCard/ui/interfaces/subscriptionCardPropsInterface";
// import { paymentCallback } from "../../api/signupApi";
// import { Button } from "../../../../shared/ui/atoms/button/button";
// import { BUTTON_VARIANT_ENUM } from "../../../../shared/ui/atoms/button/enum/buttonVarient";
// import { BUTTON_ENUMS_SIZE } from "../../../../shared/ui/atoms/button/enum/buttonSize";
// import SignupSuccessStep from "../signup/SignupSuccessStep";
// const SNAPSHOT_KEY = "signup_snapshot";

// type CallbackStatus = "loading" | "success" | "error";

// interface Snapshot {
//   gymData: GymInfo | null;
//   managerData: ManagerInfo | null;
//   planData: SUBSCRIPTION_CARD_PROPS_INTERFACE | null;
// }

// const readSnapshot = (): Snapshot => {
//   try {
//     const raw = sessionStorage.getItem(SNAPSHOT_KEY);
//     if (!raw) return { gymData: null, managerData: null, planData: null };

//     const parsed = JSON.parse(raw);

//     return {
//       gymData: parsed.gymData ?? null,
//       planData: parsed.planData ?? null,
//       managerData: parsed.managerData
//         ? { ...parsed.managerData, pass: "", confirmPass: "" }
//         : null,
//     };
//   } catch {
//     return { gymData: null, managerData: null, planData: null };
//   }
// };

// export default function PaymentCallbackPage() {
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();

//   const authority = searchParams.get("Authority");
//   const gatewayStatus = searchParams.get("Status"); // "OK" | "NOK"

//   const isInvalid = !authority || gatewayStatus !== "OK";

//   const [status, setStatus] = useState<CallbackStatus>(
//     isInvalid ? "error" : "loading"
//   );
//   const [message, setMessage] = useState(
//     isInvalid ? "پرداخت لغو شد یا ناموفق بود" : ""
//   );
//   const [snapshot] = useState<Snapshot>(readSnapshot);

//   // جلوگیری از دوبار verify (StrictMode / رفرش)
//   const calledRef = useRef(false);

//   useEffect(() => {
//     if (calledRef.current || isInvalid) return;
//     calledRef.current = true;

//     const verify = async () => {
//       try {
//         const res = await paymentCallback(authority!, gatewayStatus!);

//         // TODO: accessToken را مطابق مکانیزم auth پروژه ذخیره کن
//         // مثلاً: authStore.setAccessToken(res.data.accessToken);
//         console.log("Payment verified. refId:", res.data.refId);

//         sessionStorage.removeItem(SNAPSHOT_KEY);
//         setStatus("success");
//       } catch (error) {
//         console.error(error);
//         setMessage(
//           error instanceof Error ? error.message : "تایید پرداخت ناموفق بود"
//         );
//         setStatus("error");
//       }
//     };

//     verify();
//   }, [authority, gatewayStatus, isInvalid]);

//   return (
//     <div className={Classes.signupPage}>
//       <div className={Classes.container}>
//         <div className={Classes.content}>
//           {status === "loading" && <p>در حال تایید پرداخت، لطفاً صبر کنید...</p>}

//           {status === "error" && (
//             <div className={Classes.successContent}>
//               <h3 className={Classes.successTitle}>{message}</h3>

//               <Button
//                 variant={BUTTON_VARIANT_ENUM.primary}
//                 size={BUTTON_ENUMS_SIZE.large}
//                 className="mt-6"
//                 onClick={() => navigate("/signup")}
//               >
//                 بازگشت به ثبت‌نام
//               </Button>
//             </div>
//           )}

//           {status === "success" && (
//             <SignupSuccessStep
//               gymData={snapshot.gymData}
//               managerData={snapshot.managerData}
//               planData={snapshot.planData}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }