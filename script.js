document.addEventListener("DOMContentLoaded", function () {
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const container = document.getElementById("products-container");
  if (products.length === 0) {
    container.innerHTML = "<p>لا توجد منتجات حالياً.</p>";
  } else {
    products.forEach(product => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${product.image}" alt="${product.name}" style="width:150px;">
        <h3>${product.name}</h3>
        <p>${product.price} جنيه</p>
        <button onclick="addToCart('${product.name}', ${product.price}, '${product.image}')">🛒 أضف للسلة</button>
        <button onclick="buyNow('${product.name}', ${product.price}, '${product.image}')">✅ شراء الآن</button>
      `;
      container.appendChild(div);
    });
  }
});
const form = document.getElementById("productForm");
const productList = document.getElementById("product-list");

function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price, image });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("تمت إضافة المنتج للسلة ✅");
}

function buyNow(name, price, image) {
  const product = [{ name, price, image }];
  localStorage.setItem("cart", JSON.stringify(product));
  window.location.href = "checkout.html";
}

function toggleAdmin() {
  const password = prompt("ادخل كلمة السر:");
  if (password === "betskor123") {
    document.getElementById("adminArea").style.display = "block";
  } else {
    alert("❌ كلمة السر خاطئة!");
  }
}

document.getElementById("productForm")?.addEventListener("submit", function (e) {
  e.preventDefault();
  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;
  const imageInput = document.getElementById("productImage");
  const file = imageInput.files[0];
  if (name && price && file) {
    const reader = new FileReader();
    reader.onload = function () {
      const imageData = reader.result;
      const product = { name, price, image: imageData };
      let products = JSON.parse(localStorage.getItem("products")) || [];
      products.push(product);
      localStorage.setItem("products", JSON.stringify(products));
      location.reload();
    };
    reader.readAsDataURL(file);
  }
});
function deleteProduct(index) {
  let products = JSON.parse(localStorage.getItem("products")) || [];
  products.splice(index, 1); // حذف العنصر بناء على رقمه
  localStorage.setItem("products", JSON.stringify(products));
  location.reload(); // إعادة تحميل لعرض التحديث
}

