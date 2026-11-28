"use strict";
const STORAGE_KEY = "loginInfo";
const form = document.querySelector("#login-form");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
if (form && emailInput && passwordInput) {
    // 保存済みの値があれば自動入力する
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        const { email, password } = JSON.parse(saved);
        emailInput.value = email;
        passwordInput.value = password;
    }
    // Sign in ボタンが押されたら保存する
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const info = {
            email: emailInput.value,
            password: passwordInput.value,
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
        location.href = "home.html"; // 仮のログイン後画面へ移動
    });
}
