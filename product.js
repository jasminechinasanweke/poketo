// IMAGE SWITCH
const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("product_id");
const thumbs = document.querySelectorAll(".thumb");
const mainImage = document.getElementById("mainImage");

thumbs.forEach(img => {
  img.addEventListener("click", () => {
    mainImage.src = img.src;
  });
});


// QUANTITY BUTTONS
let qty = 1;
const qtyDisplay = document.getElementById("qty");

document.getElementById("plus").onclick = () => {
  qty++;
  qtyDisplay.textContent = qty;
};

document.getElementById("minus").onclick = () => {
  if (qty > 1) {
    qty--;
    qtyDisplay.textContent = qty;
  }
};

//total
let total = document.getElementById("total")
total === Number(qty) 

// ACCORDION
const accordions = document.querySelectorAll(".accordion");

accordions.forEach(item => {
  item.addEventListener("click", () => {
    const content = item.querySelector("p");
    content.classList.toggle("hidden");
  });
});