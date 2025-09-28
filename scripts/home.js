"use strict";
const homePage = document.getElementById("login-modal");
const logout = document.getElementById("btn-logout");
const div = document.querySelector("#welcome-message");
currentUser = JSON.parse(getFromStorage("currentUser") || "{}");
if (
  currentUser.username !== "" &&
  currentUser.firstname !== "" &&
  currentUser.username !== undefined &&
  currentUser.firstname !== undefined
) {
  // Đã được đăng nhập
  div.innerText = `Welcome ${currentUser.firstname}`;
  div.style.color = "#777777";
  div.style.fontSize = 15 + "px";
  homePage.classList.add("hidden");
} else {
  logout.classList.add("hidden");
  homePage.classList.remove("hidden");
}
function logoutPage() {
  currentUser.username = "";
  currentUser.firstname = "";
  saveToStorage("currentUser", JSON.stringify(currentUser));
  homePage.classList.remove("hidden");
  div.innerText = "";
  window.location.href = "./pages/login.html";
}

logout.addEventListener("click", logoutPage);
