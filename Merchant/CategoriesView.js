let table_category_container = document.getElementById("table_category_container");
let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

function ViewCategory() {
     let merchant_data = localStorage.getItem('merchant');
  let merchat = JSON.parse(merchant_data)

  fetch(`${BASE_URL}/categories?merchant_id=${merchat.id}`)
    .then((resp) => {
      return resp.json();
    })
    .then((data) => {
      let content = "";
      data.forEach((category) => {
        content += `
            <tr class="text-center grid grid-cols-3">
                <td class="border p-3">${category.name}</td>
                <img src="${category.image}" alt="" class="border p-3 w-20">
            </tr>
        `;
      });
      table_category_container.innerHTML = content;
    })
    .catch((err) => {
      console.log(err);
    });
}

ViewCategory();

