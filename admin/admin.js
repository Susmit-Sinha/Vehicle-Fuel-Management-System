/* Page Navigation */

const navButtons = document.querySelectorAll(".nav-link");
const pages = document.querySelectorAll(".page");

navButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    pages.forEach(function (page) {
      page.classList.remove("active-page");
    });

    navButtons.forEach(function (nav) {
      nav.classList.remove("active");
    });

    document.getElementById(button.dataset.page).classList.add("active-page");

    button.classList.add("active");
  });
});

displayUsername();

const userForm = document.getElementById("userForm");
const userFormBtn = document.getElementById("userFormBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const searchForm = document.getElementById("searchForm");
const clearSearchBtn = document.getElementById("clearSearchBtn");
