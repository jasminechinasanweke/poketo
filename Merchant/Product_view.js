let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

function getFoods() {
    // let category = localStorage.getItem("categories");
    let merchant_data = localStorage.getItem('merchant');
    let merchant = JSON.parse(merchant_data)
    let table_product_container = document.getElementById("table_product_container");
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
                <td class="border border-gray-200 p-2">
                    <button class="text-red-500 products_btn" id="${products.id}">❌</button>
                </td>
            </tr>
            `;
            });
            table_product_container.innerHTML = content;
            let my_Product_btns = document.querySelectorAll(".products_btn");
            my_Product_btns.forEach((btn) => {
                btn.addEventListener("click", function () {
                    deleteproduct(btn.id);
                })
                    .catch((err) => {
                        console.log(err);
                    });
            })

            getFoods();

            function deleteproduct(id) {
                let Product = localStorage.getItem("Product");
                let product = JSON.parse(Product)
                let ask = confirm("Are you sure you wish to delete this food?");
                if (ask == true) {
                    fetch(`${BASE_URL}/products/${product.id}`, {
                        method: "DELETE",
                    })
                        .then((resp) => {
                            return resp.json();
                        })
                        .then(() => {
                            alert("Food deleted successfully");
                        })
                        .catch((err) => {
                            console.log(err);
                        });
                }
            }
        })
    }