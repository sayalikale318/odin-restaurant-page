export default function loadMenu() {
  const content = document.getElementById("content");

  const heading = document.createElement("h1");
  heading.textContent = "Our Menu";

  const item1 = document.createElement("p");
  item1.textContent = "🍕 Pizza - ₹299";

  const item2 = document.createElement("p");
  item2.textContent = "🍔 Burger - ₹199";

  const item3 = document.createElement("p");
  item3.textContent = "🥤 Cold Drink - ₹99";

  content.append(heading, item1, item2, item3);
}