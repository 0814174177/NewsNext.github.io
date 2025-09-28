"use strict";
//DOM
const pageSizeInput = document.getElementById("input-page-size");
const categoryInput = document.getElementById("input-category");
let option = document.querySelectorAll("#input-category option");
const saveBtn = document.getElementById("btn-submit");
//Thiết lập Value cho optionlet [option] = categoryInput.children;
let objectSetting = {
  pageSizeInput: "",
  categoryInput: "",
};
objectSetting = JSON.parse(getFromStorage("objectSetting") || "{}");
if (pageSizeInput.value != "")
  pageSizeInput.value = objectSetting.pageSizeInput;
if (categoryInput.value != "")
  categoryInput.value = objectSetting.categoryInput;
option.forEach((mov) => {
  mov.value = mov.innerText;
});
async function saveSetting() {
  try {
    // Kiểm tra đầu vào
    if (pageSizeInput.value <= 0 || pageSizeInput >= 10 || pageSizeInput == "")
      throw new Error("Số trang yêu cầu không hợp lệ (1-10)");
    if (categoryInput.value == "") throw new Error("Hãy chọn chủ đề");
    objectSetting.pageSizeInput = pageSizeInput.value;
    objectSetting.categoryInput = categoryInput.value;
    saveToStorage("objectSetting", JSON.stringify(objectSetting));
    alert("Lưu dữ liệu thành công");
  } catch (err) {
    alert(err.message);
    console.error(err.message);
  }
}
saveBtn.addEventListener("click", saveSetting);
