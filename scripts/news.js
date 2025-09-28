"use strict";
//DOM
//Công cụ chuyển trang
const btnPrev = document.getElementById("btn-prev");
const pageNum = document.getElementById("page-num");
const btnNext = document.getElementById("btn-next");
//Công cụ thêm tin
const news = document.getElementById("news-container");
//Xử lý tin tức

//Tin tức mặc định
let object = {
  pageSizeInput: "",
  categoryInput: "",
};
let infoNew = {
  // Thông tin trang New
  country: "us",
  category: "technology",
  pageSize: 5, // Số lượng bài viết muốn lấy trong 1 trang
  page: 1, // Thứ tự trang
};
object = JSON.parse(getFromStorage("objectSetting") || "{}");
// saveToStorage("objectSetting")
if (
  object.pageSizeInput !== "" &&
  object.categoryInput !== "" &&
  object.pageSizeInput !== undefined &&
  object.categoryInput !== undefined
) {
  // Nếu hàm này không thực hiện thì điều kiện này mặc định
  infoNew.pageSize = object.pageSizeInput;
  infoNew.category = object.categoryInput;
}
//đã thấy thông tin infoNew Xong
let dataToUrl = {
  urlToImage: "",
  title: "",
  content: "",
  url: "",
};
function newPage(dataToUrl) {
  let text = `<div class="card mb-3" style="">
						<div class="row no-gutters">
							<div class="col-md-4">
								<img src="${dataToUrl.urlToImage}" class="card-img"
									alt="${dataToUrl.title}">
							</div>
							<div class="col-md-8">
								<div class="card-body">
									<h5 class="card-title">${dataToUrl.title}</h5>
									<p class="card-text">${dataToUrl.content}</p>
									<a href="${dataToUrl.url}"
										class="btn btn-primary">View</a>
								</div>
							</div>
						</div>
					</div>`;
  news.insertAdjacentHTML("beforeend", text);
}
function removeChild(parent) {
  while (parent.firstChild) parent.removeChild(parent.firstChild);
}
const DEFAULTS = {
  newsUrl: "https://www.reuters.com/world/",
  imgUrl: "defaultNew.png",
  title: "Không thể kết nối cơ sở dữ liệu",
  content:
    "Hệ thống tạm thời không truy cập được CSDL. Mình sẽ hiển thị dữ liệu mặc định để bạn tiếp tục sử dụng. Vui lòng thử lại sau {retryIn}.",
  desc: "Hiển thị dữ liệu mặc định do không tải được nội dung.",
  author: "Unknown",
  dateText: "—",
};
function changeUrl(value) {
  if (value === "" || value === undefined || value === null) {
    return DEFAULTS.newsUrl;
  }
  return value;
}
function changeUrlToImg(value) {
  if (value === "" || value === undefined || value === null) {
    return DEFAULTS.imgUrl;
  }
  return value;
}
function changeTitle(value) {
  if (value === "" || value === undefined || value === null) {
    return DEFAULTS.title;
  }
  return value;
}
function changeContent(value) {
  if (value === "" || value === undefined || value === null) {
    return DEFAULTS.content;
  }
  return value;
}
async function page() {
  try {
    let res = await fetch(
      `https://newsapi.org/v2/top-headlines?country=${
        infoNew.country
      }&category=${infoNew.category}&pageSize=${infoNew.pageSize}&page=${Number(
        pageNum.innerText
      )}&apiKey=ce2d6959c8a8443d94cecd9e5245d24d`
    );
    let data = await res.json();
    console.log(data);
    let total = data.totalResults;
    let maxPage;
    if (total % infoNew.page == 0) maxPage = total / infoNew.page;
    else maxPage = Math.floor(total / infoNew.page) + 1;
    //Thao tác với chỉ số trang
    if (Number(pageNum.innerText) === 1) {
      btnPrev.classList.add("hidden");
    } else if (Number(pageNum.innerText) === maxPage) {
      btnNext.classList.add("hidden");
    } else {
      btnPrev.classList.remove("hidden");
      btnNext.classList.remove("hidden");
    }
    //In bài
    //     let dataToUrl = {
    //   urlToImage: "",
    //   title: "",
    //   content: "",
    //   url: "",
    // };
    for (let i = 0; i < infoNew.pageSize; i++) {
      if (pageNum * infoNew.pageSize + (i + 1) >= total) break;
      dataToUrl = {
        urlToImage: changeUrlToImg(data?.articles?.[i]?.urlToImage),
        title: changeTitle(data?.articles?.[i]?.title),
        content: changeContent(data?.articles?.[i]?.content),
        url: changeUrl(data?.articles?.[i]?.url),
      };
      console.log(1);
      newPage(dataToUrl);
    }
  } catch (err) {
    // alert(err.message);
    console.error(err.message);
  }
}
page();
function prev() {
  pageNum.innerText = Number(pageNum.innerText) - 1;
  removeChild(news);
  page();
}
function next() {
  pageNum.innerText = Number(pageNum.innerText) + 1;
  removeChild(news);
  page();
}
pageNum.innerText = infoNew.page;
btnPrev.addEventListener("click", prev);
btnNext.addEventListener("click", next);
