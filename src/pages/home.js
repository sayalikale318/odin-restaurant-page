export default function loadHome() {
  const content = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to Sayali's Restaurant 🍽️";

  const para = document.createElement("p");
  para.textContent = "Experience the best taste in town!";

  content.append(heading, para);
}