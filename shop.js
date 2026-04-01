let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"
let shop = document.getElementById("shop")

function displayProduct() {
    let merchant_data = localStorage.getItem('merchant');
    let merchant = JSON.parse(merchant_data);

    fetch(`${BASE_URL}/products?merchant_id=${merchant.id}`)
        .then(resp => resp.json())
        .then(result => {
            let data = result.data;
            let content = "";

            data.forEach((Product) => {
                content += `
                <a href="product.html">
                <div class="group cursor-pointer">
                    <div class="relative overflow-hidden aspect-[3/4]">
                        <img src="${Product.images[0]}" class="w-full h-full object-cover">

                        <div class="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100">
                            <img src="${Product.images[1] || Product.images[0]}" class="w-full h-full object-cover">
                        </div>

                        <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <span class="bg-white px-4 py-2 text-sm">₦${Product.price}</span>
                        </div>
                    </div>

                    <h2 class="mt-2 text-sm font-bold">${Product.title}</h2>
                    <p class="text-gray-500">₦${Product.price}</p>
                </div>
                </a>
                `;
            });

            shop.innerHTML = content;
        })
        .catch(err => console.log(err));
}

displayProduct();