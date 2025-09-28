"use strict";
// user đã xuất hiện trong localStorage chưa
function compareString(userArr, username, password) {
  for (let i = 0; i < userArr.length; i++) {
    if (userArr[i].username === username && password === userArr[i].password)
      return false; // đã có
  }
  return true; // chưa có
}
class newUser {
  constructor(firstname, lastname, username, password, confirm) {
    this.firstname = firstname;
    this.lastname = lastname;
    this.username = username;
    this.password = password;
    this.confirm = confirm;
  }
  //Tên khách hàng
  name() {
    return this.firstname + this.lastname;
  }
  //Không có trường nào được bỏ trống
  validateInput(value) {
    // Check 1 trường
    return new Promise((resolve, reject) => {
      if (value === "") {
        alert("Bạn chưa nhập đầy đủ thông tin");
        reject(new Error("Trường này không được để trống!"));
      } else {
        resolve();
      }
    });
  }
  async checkInput() {
    await this.validateInput(this.firstname).catch((err) =>
      console.error("LỖI:", err)
    );
    await this.validateInput(this.lastname).catch((err) =>
      console.error("LỖI:", err)
    );
    await this.validateInput(this.username).catch((err) =>
      console.error("LỖI:", err)
    );
    await this.validateInput(this.password).catch((err) =>
      console.error("LỖI:", err)
    );
    await this.validateInput(this.confirm).catch((err) =>
      console.error("LỖI:", err)
    );
  }
  //Kiểm tra tính hợp lệ của mật khẩu
  acceptPassword() {
    if (this.password.length >= 8) return true;
    return false;
  }
  //So sánh password
  confirmPassword() {
    if (this.confirm === this.password) return true;
    return false;
  }
  //Kiểm tra đã có tài khoản này xuất hiện chưa
  async isValidAccount(userArr) {
    let check = 0;
    if (compareString(userArr, this.username, this.password) === false) {
      check = 1;
      throw new Error("Tài khoản và mật khẩu đã tồn tại");
    }
    await this.checkInput();
    if (this.acceptPassword() === false) {
      throw new Error("Mật khẩu phải đạt 8 ký tự trở lên");
      check = 1;
    }
    if (this.confirmPassword() === false) {
      throw new Error("Confirm password không giống với password");
      check = 1;
    }
    //Chuyển sang trạng thái đăng nhập
    if (check == 0) return true; // có thể đăng ký
    return false; // Không thể đăng ký
  }
}
//File này sẽ làm cho các mục bên trong trang web hiện lên
//CLass Task
class Task {
  constructor(content, username) {
    this.task = content;
    this.owner = username;
    this.isDone = false;
  }
}
//
