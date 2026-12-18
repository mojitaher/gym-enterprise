
export interface OwnerBody {
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

export interface GymBody {
  name: string;
  phone: string;
  address: string;
  city: string;
  description: string;
}

export interface PlanBody {
  planId: string;
}


export interface RegisterOwnerResponse {
  registrationId?: string;
  success?: boolean;
  data?: {
    registrationId?: string;
  };
}


export interface Plan {
  id: string;
  name: string;
  description: string;
  priceToman: string;
  durationInDays: number;
  maxCoaches: number;
  maxAthletes: number | null;
}

export interface PlansResponse {
  success: boolean;
  data: Plan[];
}


export interface RegisterPaymentData {
  paymentId: string;
  authority: string;
  amountToman: string;
  paymentUrl: string;
}

export interface RegisterPaymentResponse {
  success: boolean;
  data: RegisterPaymentData;
}



// export interface PaymentCallbackData {
//   success: boolean;
//   refId: string;
//   registrationId: string;
//   user: {
//     id: string;
//     username: string;
//     role: string;
//   };
//   gym: {
//     id: string;
//   };
//   accessToken: string;
//   expiresIn: string;
// }

// export interface PaymentCallbackResponse {
//   success: boolean;
//   data: PaymentCallbackData;
// }