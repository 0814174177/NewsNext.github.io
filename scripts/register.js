"use strict";
//Lấy thông tin từ localStorage
//DOM
const firstname = document.getElementById("input-firstname");
const lastname = document.getElementById("input-lastname");
const username = document.getElementById("input-username");
const password = document.getElementById("input-password");
const passwordConfirm = document.getElementById("input-password-confirm");
const register = document.getElementById("btn-submit");
//Xử lý sự kiện nút bấm
async function clickRegister() {
  try {
    // để báo lỗi ở phần check
    let newAccount = new newUser(
      firstname.value,
      lastname.value,
      username.value,
      password.value,
      passwordConfirm.value
    );
    //Nếu thỏa mãn các đik thì sẽ chuyển thông tin vào newUser và thêm vào userArr
    if ((await newAccount.isValidAccount(userArr)) === true) {
      userArr.push(newAccount);
      saveToStorage("userArr", JSON.stringify(userArr));
      //Chuyển trạng thái của trang Web thành trạng thái người dùng
      window.location.href = "../pages/login.html";
      console.log("Bạn đã đăng ký thành công");
    } else {
      throw new Error("Đăng ký không hợp lệ");
    }
  } catch (err) {
    alert(err.message);
    console.error(err.message);
  }
}
register.addEventListener("click", clickRegister);
console.log(userArr);
