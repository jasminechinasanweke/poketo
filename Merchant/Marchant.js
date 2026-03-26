let input_form = document.querySelectorAll(".input_form")
let first_name = document.getElementById("first_name")
let last_name = document.getElementById("last_name")
let submit = document.getElementById("submit")
let phone = document.getElementById("phone")
let store_name = document.getElementById("store_name")
let descp = document.getElementById("descp")
let email = document.getElementById("email")
let password = document.getElementById("password")
let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"
let all_merchant_arr = []

submit.addEventListener("click", function () {
let check = false;
    for (let i = 0; i < input_form.length; i++) {
        if (input_form[i].value == "" || input_form[i].value == null) {
            input_form[i].nextElementSibling.innerText = "* information is required";
            check = true;
        } else {
            input_form[i].nextElementSibling.innerText = "";
            check = false;
        }
    }
    if(check == false){
        createMerchant();
    }


});


function createMerchant() {
    let Merchant_obj = {
        first_name: first_name.value,
        last_name: last_name.value,
        email: email.value,
        phone: phone.value,
        store_name: store_name.value,
        descp: descp.value,
        password: password.value,
    };

    fetch(`${BASE_URL}/merchants`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Merchant_obj)
    }).then((resp) => {
        return resp.json();
    }).then((data) => {
        alert("merchant registered");
        console.log(data);
        window.location.href = './marchantLogin.html';
    }).catch((err) => {
        console.log(err);
        alert("err life")
    })

    // let local_storage = localStorage.getItem("merchant");

    // if (local_storage) {
    //     all_merchant_arr = JSON.parse(local_storage);
    // }

    // all_merchant_arr.push(Merchant_obj);

    // localStorage.setItem("merchant", JSON.stringify(all_merchant_arr));

}


