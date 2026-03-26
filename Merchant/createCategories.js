let category_name = document.getElementById("name");
let create_btn = document.getElementById("create_btn");
let image = document.getElementById("image")
let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

function createCategory() {
  let merchant_data = localStorage.getItem('merchant');
  let merchat = JSON.parse(merchant_data)
  console.log(merchat)
  let category_obj = {
    merchant_id: merchat.id,
      name: category_name.value,
    image: image.value,
  };
  fetch(`${BASE_URL}/categories`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(category_obj),
  })
    .then((resp) => {
      return resp.json();
    })
    .then((data) => {
      if(data.code == 404){
        alert("An error occurred");
        console.log(data)
      } else{
        alert("Created Categories")
        console.log(data)
        localStorage.setItem("categories", JSON.stringify(data));
         window.location.href = "./create_product.html"
      }
     
    })
    .catch((err) => {
      alert("An error occurred");
      console.log(err);
    });
}

create_btn.addEventListener("click", (e) => {
  e.preventDefault();
  createCategory();
});