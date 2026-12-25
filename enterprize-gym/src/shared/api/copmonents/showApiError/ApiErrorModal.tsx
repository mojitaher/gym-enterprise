
import { Button } from "../../../ui/atoms/button/button";
import type { API_ERROR_MODAL_PROPS } from "../../interfaces/apiErrorModalInterface";
import Classes from '../../styles/apiErrorModal.module.css'

export default function ApiErrorModal({
  closeModal,
  message,
}: API_ERROR_MODAL_PROPS) {
  return (
    <div className={Classes.errorModal}>
      <div className={Classes.errorIcon}>
        <span className="text-2xl">!</span>
      </div>
      <p className={Classes.errorMessage}>
        {message || "متأسفانه مشکلی در انجام درخواست پیش آمده است."}
      </p>
      <Button variant="primary" size="large" onClick={closeModal}>
متوجه شدم
      </Button>
    </div>
  );
}