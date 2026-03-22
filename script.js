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

const images = [
    { id: 1, image: "https://www.poketo.com/cdn/shop/files/PK-loveYourMindJournal-Product-2.webp?v=1697459558&width=310", description: "Headspace X  Poketo Journal", Price: 12 },
    { id: 2, image: "https://www.poketo.com/cdn/shop/files/PK-FeelItAllGelPens-Product-2.webp?v=1697459494&width=310", description: "Headspace X  Poketo Pen", Price: 8 },
    { id: 3, image: "https://www.poketo.com/cdn/shop/files/PK-MentalNotes-Product-2.webp?v=1697459633&width=310", description: "Headspace X  Poketo Sticky Note", Price: 9 },
    { id: 4, image: "https://www.poketo.com/cdn/shop/files/PK-Headspace-MindfulnessCards-1.jpg?v=1707153855&width=310", description: "Headspace X  Poketo Mindfulness Cards", Price: 15 },
];

let grid = document.getElementById("grid")


function displayCompanies(data) {
    let content = "";
    data.forEach((result) => {
        content += `
    
    <div class="mt-5">
               <div><img src="${result.image}" alt="logo"></div>
                <h2 class="mt-5">${result.description}</h2>
                <p>₦${result.Price}</p>
    </div>
    `
    })
    grid.innerHTML = content;
}

displayCompanies(images)
