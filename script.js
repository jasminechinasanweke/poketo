const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

});


let swiper2 = new Swiper('.swiper2', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,
   autoplay: {
   delay: 2000,
 },
 slidesPerView: 6,

});

// const images = [
//     { id: 1, image: "https://www.poketo.com/cdn/shop/files/PK-loveYourMindJournal-Product-2.webp?v=1697459558&width=310", description: "Headspace X  Poketo Journal", Price: 12 },
//     { id: 2, image: "https://www.poketo.com/cdn/shop/files/PK-FeelItAllGelPens-Product-2.webp?v=1697459494&width=310", description: "Headspace X  Poketo Pen", Price: 8 },
//     { id: 3, image: "https://www.poketo.com/cdn/shop/files/PK-MentalNotes-Product-2.webp?v=1697459633&width=310", description: "Headspace X  Poketo Sticky Note", Price: 9 },
//     { id: 4, image: "https://www.poketo.com/cdn/shop/files/PK-Headspace-MindfulnessCards-1.jpg?v=1707153855&width=310", description: "Headspace X  Poketo Mindfulness Cards", Price: 15 },
// ];

let BASE_URL = "http://ecommerce.reworkstaging.name.ng/v2"
let grid = document.getElementById("grid")


function displayProduct() {
   let merchant_data = localStorage.getItem('merchant');
    let merchant = JSON.parse(merchant_data)
    let content = "";
   fetch(`${BASE_URL}/products?merchant_id=${merchant.id}${id}`)
   .then((resp)=>{
    return resp.json();
   })
   .then((result)=>{
     let data = result.data;
    console.log(data)
    data.forEach((Product)=>{
      content +=`
                 <img src="${Product.images}" alt="Food" class="w-full h-80 object-cover" />
                 <h2 class="text-2xl font-medium">${Product.title}</h2>
                <p class="py-2 text-sm text-gray-700">${Product.descp}</p>
                <h4 class="font-bold mb-2">$${Product.price}</h4>
                <h4 class="font-bold mb-2">$${Product.brand}</h4>
                <h4 class="font-bold mb-2">$${Product.quantity}</h4>
             
      `
    })
    
     grid.innerHTML = content;
     
   })
   .catch((err) => {
      console.log(err);
    });
    
}

displayProduct()
// function getFoods() {
//   let food_container = document.getElementById("food_container");
//   let content = "";

//   fetch(`${baseurl}/food`)
//     .then((resp) => {
//       return resp.json();
//     })
//     .then((data) => {
//       data.forEach((food) => {
//         content += `
//            
//             `;
//       });
//       food_container.innerHTML = content;
//     })
//     
// }

// getFoods();
