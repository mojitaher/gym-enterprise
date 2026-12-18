
interface ManagerLoginRequest {
  username: string;
  password: string;
}

export const managerLoginApi = async (
  request: ManagerLoginRequest
) => {
  const response = await fetch(
    `https://stipulate-throttle-zero.ngrok-free.dev/identity/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.message || "نام کاربری یا رمز عبور اشتباه است"
    );
  }

  return data;
};
