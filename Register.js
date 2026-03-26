let input_form = document.querySelectorAll(".input_form")
let submit = document.getElementById("submit")
 let first_name = document.getElementById("first_name")
 let last_name = document.getElementById("last_name")
 let email = document.getElementById("email")
 let phone = document.getElementById("phone")
 let password = document.getElementById("password")
 let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"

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
    if (check == false) {
        create_users();
    }

});

function create_users() {
    let users_obj = {
        first_name: first_name.value,
        last_name: last_name.value,
        email: email.value,
        phone: phone.value,
        password: password.value,
    };

    fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(users_obj)
    }).then((resp) => {
        return resp.json();
    }).then((data) => {
        alert("user registered");
        console.log(data);
         window.location.href = './login.html';
    }).catch((err) => {
        console.log(err);
        alert("err life")
    })
}