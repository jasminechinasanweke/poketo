let total_products = document.getElementById("total_products");

let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

function getproduct() {
    let merchant_data = localStorage.getItem('merchant');
  let merchat = JSON.parse(merchant_data)

  fetch(`${BASE_URL}/products?merchant_id=${merchat.id}`)
    .then((resp) => {
      return resp.json();
    })
    .then((result) => {
      let data = result.data;
      total_products.innerText = data.length;
    })
    .catch((err) => {
      console.log(err);
    });
}

getproduct();

let total_users = document.getElementById("total_users");

function getuser() {
  fetch(`${BASE_URL}/users`)
    .then((resp) => {
      return resp.json();
    })
    .then((data) => {
      total_users.innerHTML = data.length;
    })
    .catch((err) => {
      console.log(err);
    });
}

getuser();

let total_tote = document.getElementById("total_tote")

function gettote(){
   fetch(`${BASE_URL}/carts?user_id=69c534781595cbe810455ce4`)
    .then((resp) => {
      return resp.json();
    })
    .then((data) => {
      total_users.innerHTML = data.length;
    })
    .catch((err) => {
      console.log(err);
    });
}

gettote()

function getFoods() {
  // let category = localStorage.getItem("categories");
  let merchant_data = localStorage.getItem('merchant');
  let merchant = JSON.parse(merchant_data)
  let total_customer = document.getElementById("total_customer");
  let content = "";

  fetch(`${BASE_URL}/products?merchant_id=${merchant.id}`)
    .then((resp) => {
      return resp.json();
    })
    .then((result) => {
      let data = result.data;
      console.log(data)
      data.forEach((products) => {
        content += `
              <tr>
                <td class="border border-gray-200 p-2">${products.title}</td>
                <td class="border border-gray-200 p-2">$${products.descp}</td>
                <td class="border border-gray-200 p-2">${products.price}</td>
                <td class="border border-gray-200 p-2">${products.brand}</td>
                 <td class="border border-gray-200 p-2">${products.quantity}</td>
                <td class="border border-gray-200 p-2">
                    <img src="${products.images}" alt="Food" class="w-20" />
                </td>
            </tr>
            `;
      });
      total_customer.innerHTML = content;
      // let my_Product_btns = document.querySelectorAll(".products_btn");
      // my_Product_btns.forEach((btn => {
      //     btn.addEventListener('click', function () {
      //         deleteproduct(btn.id)
      //     })
      // }));
    })
    .catch((err) => {
      console.log(err);
    });
}

getFoods();