let input_form = document.querySelectorAll(".input_form")
let title = document.getElementById("title")
let price = document.getElementById("price")
let brand = document.getElementById("brand")
let quantity = document.getElementById("quantity")
let images = document.getElementById("images")
let descp = document.getElementById("descp")
let currency = document.getElementById("currency")
let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"
let create_btn = document.getElementById("create_btn")

create_btn.addEventListener("click", function () {
    let isValid = true;

    for (let i = 0; i < input_form.length; i++) {
        if (input_form[i].value === "") {
            input_form[i].nextElementSibling.innerText = "* information is required";
            isValid = false;
        } else {
            input_form[i].nextElementSibling.innerText = "";
        }
    }

    if (isValid) {
        createNewProduct();
    }
});


function createNewProduct() {
    let merchant_id= localStorage.getItem("categories");
    let marchat = JSON.parse(merchant_id)
    let merchant_data = localStorage.getItem('merchant');
    let merchat = JSON.parse(merchant_data)

    let products_obj = {

        title: title.value,
        descp: descp.value,
        price: Number(price.value),
        brand: brand.value,
        quantity: Number(quantity.value),
        images: images.value,
        currency:currency.value,
        category_id:marchat.id,
        merchant_id: merchat.id,
        //  merchant_id: merchant?.id   // 👈 IMPORTANT
    };

    fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(products_obj),
    }).then((resp) => {
        return resp.json();
    }).then((data) => {
        if(data.code == 404){
           alert("An error occurred");
            console.log(data);
        }else{
            alert("producr created successfully");
             console.log(data);
               localStorage.setItem("Product", JSON.stringify(data));
            //  window.location.href = "./index.html"
        }
       
    }).catch((err) => {
        console.log(err);
        alert("An error occurred");
    });
}

