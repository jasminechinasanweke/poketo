let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

function getFoods() {
    // let category = localStorage.getItem("categories");
    let merchant_data = localStorage.getItem('merchant');
    let merchant = JSON.parse(merchant_data)
    let table_user_container = document.getElementById("table_user_container");
    let content = "";

    fetch(`${BASE_URL}//users?merchant_id=${merchant.id}`)
        .then((resp) => {
            return resp.json();
        })
        .then((data) => {
            console.log(data)
            data.forEach((products) => {
                content += `
              <tr>
                <td class="border border-gray-200 p-2">${products.first_name}</td>
                <td class="border border-gray-200 p-2">$${products.last_name}</td>
                <td class="border border-gray-200 p-2">${products.email}</td>
                <td class="border border-gray-200 p-2">${products.phone}</td>
                 <td class="border border-gray-200 p-2">${products.password}</td>
                <td class="border border-gray-200 p-2">
                    <button class="text-red-500 Users_btn" id="${products.id}">❌</button>
                </td>
            </tr>
            `;
            });
            table_user_container.innerHTML = content;
            // let my_users_btns = document.querySelectorAll(".User_btn");
            // my_users_btns.forEach((btn => {
            //     btn.addEventListener('click', function () {
            //         deleteUser(btn.id)
            //     })
            // }));
        })
        .catch((err) => {
            console.log(err);
        });
}

getFoods();

// function deleteUser(id) {
//     let ask = confirm("Are you sure you wish to delete this food?");
//     if (ask == true) {
//         fetch(`${BASE_URL}/users/${id}`, {
//             method: "DELETE",
//         })
//             .then((resp) => {
//                 return resp.json();
//             })
//             .then((data) => {
//                 console.log(data)
//                  alert("User deleted successfully");
//             })
//             .catch((err) => {
//                 console.log(err);
//             });
//     }
// }