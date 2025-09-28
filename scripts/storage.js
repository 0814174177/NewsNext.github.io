"use strict";
//Một số acc có sẵn
//Thông tin admin

let currentUser = {
  username: "",
  firstname: "",
};
function saveToStorage(key, value) {
  localStorage.setItem(key, value);
}
function getFromStorage(key, defaultVal) {
  return localStorage.getItem(key) || defaultVal;
}
let userArr = [];
userArr = JSON.parse(getFromStorage("userArr") || "[]");
if (userArr.length === 0) {
  userArr = [
    {
      firstName: "Minh",
      lastName: "Nguyen",
      username: "minh.nguyen",
      password: "Passw0rd!",
      confirmPassword: "Passw0rd!",
    },
    {
      firstName: "Linh",
      lastName: "Tran",
      username: "linh.tran",
      password: "L1nh@2025",
      confirmPassword: "L1nh@2025",
    },
    {
      firstName: "Quang",
      lastName: "Pham",
      username: "quang.pham",
      password: "Qph4m!888",
      confirmPassword: "Qph4m!888",
    },
    {
      firstName: "Hai",
      lastName: "Le",
      username: "hai.le",
      password: "H@iLe2025",
      confirmPassword: "H@iLe2025",
    },
    {
      firstName: "Trang",
      lastName: "Vo",
      username: "trang.vo",
      password: "Tr4ng!Pwd",
      confirmPassword: "Tr4ng!Pwd",
    },
    {
      firstName: "Nam",
      lastName: "Do",
      username: "nam.do",
      password: "N@mDo1234",
      confirmPassword: "N@mDo1234",
    },
  ];
  saveToStorage("userArr", JSON.stringify(userArr));
}
