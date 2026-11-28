type LoginInfo = {
  email: string;
  password: string;
};

const STORAGE_KEY = "loginInfo";

const form = document.querySelector<HTMLFormElement>("#login-form");
const emailInput = document.querySelector<HTMLInputElement>("#email");
const passwordInput = document.querySelector<HTMLInputElement>("#password");

if (form && emailInput && passwordInput) {
  // 保存済みの値があれば自動入力する
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    const { email, password }: LoginInfo = JSON.parse(saved);
    emailInput.value = email;
    passwordInput.value = password;
  }

  // Sign in ボタンが押されたら保存する
  form.addEventListener("submit", (event) => {
    event.preventDefault(); 
    const info: LoginInfo = {
      email: emailInput.value,
      password: passwordInput.value,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
    location.href = "home.html"; // 仮のログイン後画面へ移動
  });
}
