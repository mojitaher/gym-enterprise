import type { ReactNode } from "react";

export interface MODAL_INTERFACES {
  title: string;
  content:
    | ReactNode
    | ((
        closeModal: () => void,
        message?: string
      ) => ReactNode);
}