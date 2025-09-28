"use strict";
//DOM
const username = document.getElementById("input-username");
const password = document.getElementById("input-password");
const submit = document.getElementById("btn-submit");
userArr = JSON.parse(getFromStorage("userArr") || "[]");
function findFirstName(userArr, username, password) {
  for (let i = 0; i < userArr.length; i++) {
    if (userArr[i].username === username && userArr[i].password === password)
      return userArr[i].firstname;
  }
}
async function login() {
  try {
    if (username.value === "") throw new Error("Điền thông tin username");
    if (password.value === "") throw new Error("Điền thông tin mật khẩu");
    if (compareString(userArr, username.value, password.value) === false) {
      // Đã có
      currentUser.username = username.value;
      currentUser.firstname = findFirstName(
        userArr,
        username.value,
        password.value
      );
      console.log(currentUser);
      saveToStorage("currentUser", JSON.stringify(currentUser));
      window.location.href = "../index.html";
    } else {
      throw new Error("Tên đăng nhập hoặc mật khẩu không đúng");
    }
  } catch (err) {
    alert(err.message);
    console.error(err.message);
  }
}
submit.addEventListener("click", login);
console.log(userArr);
