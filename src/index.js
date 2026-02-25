import "./style.css";
import loadHome from "./pages/home";
import loadMenu from "./pages/menu";
import loadAbout from "./pages/about";

const content = document.getElementById("content");

function clearContent() {
  content.innerHTML = "";
}

function createNavbar() {
  const nav = document.createElement("nav");

  const homeBtn = document.createElement("button");
  homeBtn.textContent = "Home";
  homeBtn.addEventListener("click", () => {
    clearContent();
    loadHome();
  });

  const menuBtn = document.createElement("button");
  menuBtn.textContent = "Menu";
  menuBtn.addEventListener("click", () => {
    clearContent();
    loadMenu();
  });

  const aboutBtn = document.createElement("button");
  aboutBtn.textContent = "About";
  aboutBtn.addEventListener("click", () => {
    clearContent();
    loadAbout();
  });

  nav.append(homeBtn, menuBtn, aboutBtn);
  document.body.insertBefore(nav, content);
}

createNavbar();
loadHome();