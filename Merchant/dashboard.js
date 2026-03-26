let total_products = document.getElementById("total_products");

let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

function getFoods() {
  fetch(`${BASE_URL}/products`)
    .then((resp) => {
      return resp.json();
    })
    .then((data) => {
      total_products.innerHTML = data.length;
    })
    .catch((err) => {
      console.log(err);
    });
}

getFoods();