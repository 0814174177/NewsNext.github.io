"use strict";
//DOM
const title = document.getElementById("input-task");
const addBtn = document.getElementById("btn-add");
const mainContent = document.getElementById("todo-container");
let todoList = document.getElementById("todo-list");
let list = document.querySelectorAll("#todo-list li");
let deleteSpan = document.querySelectorAll("#todo-list li span");
//Kiểm tra curentUser có hoạt động không
currentUser = JSON.parse(getFromStorage("currentUser") || "{}");
let todoArr = []; //Danh sách công việc
if (
  (currentUser.username !== "" && currentUser.firstname !== "") ||
  (currentUser.username !== undefined && currentUser.firstname !== undefined)
) {
  todoArr = JSON.parse(getFromStorage(currentUser.username) || "[]");
  mainContent.classList.remove("hidden");
}
// Lấy thông tin công việc người dùng
else {
  mainContent.classList.add("hidden");
}
// Xử lý sự kiện thêm xóa sự kiện trong localStorage
function addJobToLocalStorage(job) {
  todoArr.push(job);
  saveToStorage(currentUser.username, JSON.stringify(todoArr));
}
function removeJobFromLocalStorage(task) {
  // Lấy dữ liệu và lưu thành class Task
  for (let i = 0; i < todoArr.length; i++) {
    if (todoArr[i].task.trim() === task) {
      todoArr.splice(i, 1); // Xóa
      saveToStorage(currentUser.username, JSON.stringify(todoArr)); // Lưu
      break;
    }
  }
}
function isDone(task) {
  //Nhận
  for (let i = 0; i < todoArr.length; i++) {
    if (todoArr[i].task === task && todoArr[i].isDone === false) {
      todoArr[i].isDone = true;
      saveToStorage(currentUser.username, JSON.stringify(todoArr));
      return true;
    }
    if (todoArr[i].task === task && todoArr[i].isDone === true) {
      todoArr[i].isDone = false;
      saveToStorage(currentUser.username, JSON.stringify(todoArr));
      return false;
    }
  }
}
//Kiểm tra xem công việc muốn thêm đã có trong Storage chưa
// Xử lý sự kiện thêm việc
async function addToDo() {
  try {
    if (title.value === "") throw new Error("Please Please fill in the blanks");
    title.value = title.value.trim();
    let job = new Task(title.value, currentUser.username);
    //Tạo li span
    let li = document.createElement("li");
    let span = document.createElement("span");
    span.classList.add("close");
    span.innerText = "×";
    li.innerText = job.task;
    li.appendChild(span);
    //Thêm vào lưu trữ và trình duyệt
    addJobToLocalStorage(job);
    todoList.prepend(li);
    //Cập nhập nodeList Tĩnh
    list = document.querySelectorAll("#todo-list li");
    deleteSpan = document.querySelectorAll("#todo-list li span");
    clickList(li);
    clickDelete(span);
    console.log(todoArr);
  } catch (err) {
    alert(err.message);
    console.log(err.message);
  }
}
addBtn.addEventListener("click", addToDo);
//Xử lý sự kiện việc đã hoàn thành
function clickList(mov) {
  mov.addEventListener("click", () => {
    // Lấy thẻ ra, chuyển thành true rồi nhét lại vô
    // Đánh dấu công việc đã hoàn thành // CHƯA hoàn thành
    //Trình duyệt
    if (isDone(mov.firstChild.nodeValue.trim()) === true)
      // đã hoàn thành
      mov.classList.add("checked");
    else mov.classList.remove("checked");
  });
}
list.forEach((mov) => clickList(mov));
// Xử lý sự kiện khi người dùng ấn vào nút x
function clickDelete(mov) {
  // Cập nhập lại các nút được thêm
  mov.addEventListener("click", (e) => {
    e.stopPropagation();
    // Tìm Li gần nhất
    let li = mov.closest("li");
    const task = li.firstChild.nodeValue.trim(); // đừng dùng innerText (có cả dấu ×)
    removeJobFromLocalStorage(task);
    li.remove();
  });
}
function displayToDoList() {
  if (todoArr === "" || todoArr === undefined || todoArr === null) return;
  todoArr.forEach((mov) => {
    let li = document.createElement("li");
    let span = document.createElement("span");
    li.innerText = mov.task;
    span.innerText = "×";
    span.classList.add("close");
    li.appendChild(span);
    if (mov.isDone === true) {
      // Công việc đã được làm
      li.classList.add("checked");
    }
    todoList.prepend(li); // Hiện ra trình duyệt
  });
  list = document.querySelectorAll("#todo-list li");
  list.forEach((mov) => clickList(mov));
  deleteSpan = document.querySelectorAll("#todo-list li span");
  deleteSpan.forEach((mov) => clickDelete(mov));
}
displayToDoList();
console.log(todoArr);
deleteSpan.forEach((mov) => clickDelete(mov));
