let input_form = document.querySelectorAll(".input_form")
let submit = document.getElementById("submit")
let email = document.getElementById("email")
let password = document.getElementById("password")
let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"


submit.addEventListener("click", function () {

    for (let i = 0; i < input_form.length; i++) {
        if (input_form[i].value == "" || input_form[i].value == null) {
            input_form[i].nextElementSibling.innerText = "* information is required"
        } else {
            input_form[i].nextElementSibling.innerText = ""
        }
    }
    createMerchant();


});

function createMerchant() {
    let Merchant_obj = {
        email: email.value,
        password: password.value,
    };

    fetch(`${BASE_URL}/merchants/login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(Merchant_obj)
    }).then((resp) => {
        return resp.json();
    }).then((data) => {

        if (data.code == 404) {
            alert('An error occurred');
            console.log(data)
        } else {
            alert("merchant Login");
            console.log(data)
            localStorage.setItem("merchant", JSON.stringify(data));
            window.location.href = './Dashboard.html'
        }
    }).catch((err) => {
        console.log(err);
        alert("err life")
    })



}
