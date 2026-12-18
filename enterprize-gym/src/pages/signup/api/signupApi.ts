
import type {
  GymBody,
  OwnerBody,
  
  PlanBody,
  PlansResponse,
  RegisterOwnerResponse,
  RegisterPaymentResponse,
} from "./interfaces/apiInterfaces";

const BASE_URL = "https://stipulate-throttle-zero.ngrok-free.dev";

const headers = {
  "Content-Type": "application/json",
  "ngrok-skip-browser-warning": "true",
};

const credentials: RequestCredentials = "include";

/* ---------- ثبت مدیر ---------- */


export const registerOwner = async (
  body: OwnerBody
): Promise<RegisterOwnerResponse> => {
  const response = await fetch(`${BASE_URL}/gyms/register/owner`, {
    method: "POST",
    headers,
    credentials,
    body: JSON.stringify(body),
  });

  const data = await response.json();

  console.log("Register Owner Status:", response.status);
  console.log("Register Owner Response:", data);

  if (!response.ok) {
    throw new Error(
      data.message || `ثبت مدیر ناموفق بود (${response.status})`
    );
  }

  const registrationId =
    data.registrationId ?? data.data?.registrationId;

  if (!registrationId) {
    throw new Error("شناسه ثبت‌نام در پاسخ بک‌اند وجود ندارد");
  }

  return { registrationId };
};

/* ---------- ویرایش مدیر ---------- */

export const updateOwner = async (
  registrationId: string,
  body: OwnerBody
): Promise<unknown> => {
  const response = await fetch(
    `${BASE_URL}/gyms/register/${registrationId}/owner`,
    {
      method: "PUT",
      headers,
      credentials,
      body: JSON.stringify(body),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "ویرایش اطلاعات مدیر ناموفق بود");
  }

  return data;
};

/* ---------- ثبت باشگاه ---------- */

export const registerGym = async (
  registrationId: string,
  body: GymBody
): Promise<unknown> => {
  const response = await fetch(
    `${BASE_URL}/gyms/register/${registrationId}/gym`,
    {
      method: "POST",
      headers,
      credentials,
      body: JSON.stringify(body),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "ثبت اطلاعات باشگاه ناموفق بود");
  }

  return data;
};

/* ---------- ثبت پلن ---------- */

export const submitPlan = async (
  registrationId: string,
  body: PlanBody
): Promise<unknown> => {
  const response = await fetch(
    `${BASE_URL}/gyms/register/${registrationId}/plan`,
    {
      method: "POST",
      headers,
      credentials,
      body: JSON.stringify(body),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "ثبت پلن ناموفق بود");
  }

  return data;
};

/* ---------- دریافت پلن‌ها ---------- */

export const getPlans = async (): Promise<PlansResponse> => {
  const response = await fetch(`${BASE_URL}/plans`, {
    headers,
    credentials,
  });

  const data: PlansResponse = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("دریافت پلن‌ها ناموفق بود");
  }

  return data;
};


/* ---------- ثبت درگاه پرداخت ---------- */

export const registerPayment = async (
  registrationId: string
): Promise<RegisterPaymentResponse> => {
  const response = await fetch(
    `${BASE_URL}/payment/register/${registrationId}`,
    {
      method: "POST",
      headers,
      credentials,
    }
  );

  const data: RegisterPaymentResponse = await response.json();

  console.log("Register Payment Status:", response.status);
  console.log("Register Payment Response:", data);

  if (!response.ok || !data.success) {
    throw new Error("درخواست پرداخت ناموفق بود");
  }

  if (!data.data?.paymentUrl) {
    throw new Error("آدرس درگاه پرداخت وجود ندارد");
  }

  return data;
};

/* ---------- Callback پرداخت ---------- */

// export const paymentCallback = async (
//   authority: string,
//   status: string
// ): Promise<PaymentCallbackResponse> => {
//   // سواگر هر دو حالت (حرف بزرگ و کوچک) را required کرده، پس هر دو را می‌فرستیم
//   const query = new URLSearchParams({
//     Authority: authority,
//     authority,
//     Status: status,
//     status,
//   });

//   const response = await fetch(`${BASE_URL}/payment/callback?${query}`, {
//     method: "GET",
//     headers,
//     credentials, // برای ست شدن کوکی refresh_token حتماً لازم است
//   });

//   const data: PaymentCallbackResponse = await response.json();

//   console.log("Payment Callback Status:", response.status);
//   console.log("Payment Callback Response:", data);

//   if (!response.ok || !data.success || !data.data?.success) {
//     throw new Error(
//       (data as unknown as { message?: string }).message ||
//         "تایید پرداخت ناموفق بود"
//     );
//   }

//   return data;
// };