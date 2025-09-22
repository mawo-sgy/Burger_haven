const section = document.querySelector("section");

const menu = {
  burgers: [
    {
      img: "images/TheCreamyOnionCrunch.png",
      title: "The Creamy Onion Crunch",
      description: "Tender grilled chicken breast topped with crisp salad, silky mayo, and a rich creamy onion sauce — a fresh and comforting bite in every mouthful.",
      price: 8.99
    },
    {
      img: "images/TheBigSmokyClassic.png",
      title: "The Big Smoky Classic",
      description: "Two thick, juicy beef patties stacked with melted cheddar, tangy pickles, and a rich smoky brown sauce that ties it all together — a timeless flavor with a bold twist.",
      price: 10.99
    },
    {
      img: "images/TheOceanBite.png",
      title: "The Ocean Bite",
      description: "A tender fish fillet with melted cheese and creamy sauce, served in a soft bun — a simple catch straight from the sea.",
      price: 7.99
    },
    {
      img: "images/TheDakarDelight.png",
      title: "The Dakar Delight",
      description: "A tender chicken fillet with smoky turkey bacon, melted cheddar, crisp onion, and pickles, all nestled in a striking black bun with a creamy white sauce — a vibrant, flavorful taste of Senegal in every bite.",
      price: 9.99
    },
    {
      img: "images/TheGoldenHarmony.png",
      title: "The Golden Harmony",
      description: "A crispy fried chicken fillet topped with tender onion slices, crunchy carrots, and a luscious sweet cream sauce — a perfect balance of crisp, creamy, and subtly sweet in every bite.",
      price: 8.49
    },
    {
      img: "images/TheOceanFresh.png",
      title: "The Ocean Fresh",
      description: "Crispy fish fillet layered with white cheese, crunchy pickles, fresh salad, and juicy tomato — a refreshing wave of flavor that’s light, crisp, and satisfying.",
      price: 8.99
    },
    {
      img: "images/TheDoubleSmockyCrunch.png",
      title: "The Double Smoky Crunch",
      description: "Two thick, juicy beef patties layered with melted cheddar, topped with crispy beef bacon, fresh salad, ripe tomato, and crunchy pickles — a bold, hearty bite in every layer.",
      price: 11.49
    },
    {
      img: "images/TheDoubleCluck.png",
      title: "The Double Cluck",
      description: "Two golden, crispy fried chicken fillets layered with fresh garden salad, juicy tomato, and melted cheddar — a flavorful tower of crunch and creaminess in every bite.",
      price: 10.49
    },
    {
      img: "images/TheDeepSeaCrunch.png",
      title: "The Deep Sea Crunch",
      description: "Two golden fish fillets stacked with cheddar, crisp salad, and a zesty black pepper cheese — a fearless bite that hits like a wave from the deep.",
      price: 9.99
    },
    {
      img: "images/TheSamuraiStack.png",
      title: "The Samurai Stack",
      description: "Two juicy beef patties layered with melted cheddar, fresh tomato, crisp salad, onion, and pickles, all drizzled with a sweet Samurai sauce — a bold, daring flavor adventure in every bite.",
      price: 11.99
    } 
  ],
  sides: [
    {
      img: "images/TheClassicBox.png",
      title: "The Classic Box",
      description: "A medium serving of golden French fries — perfectly seasoned, hot, and ready to enjoy with any burger.",
      price: 3.49
    },
    {
      img: "images/TheSweetBox.png",
      title: "The Sweet Box",
      description: "Golden sweet potato fries with a caramelized edge — naturally sweet, lightly crisp, and a perfect twist on the classic side.",
      price: 4.49
    },
    {
      img: "images/TheGrandBox.png",
      title: "The Grand Box",
      description: "An overflowing box of golden French fries — crispy on the outside, soft inside, and perfect for endless snacking.",
      price: 5.99
    }
  ],
  desserts: [
    {
      img: "images/sweet_plate.png",
      title: "Sweet Indulgence Platter",
      description: "A colorful assortment of mini cakes, pastries, and sweet treats, perfect for sharing or satisfying your sugar cravings.",
      price: 8.99
    },

    {
      img: "images/cheesecake.png",
      title: "Berrylicious Cheesecake",
      description: "A creamy cheesecake topped with fresh strawberries, blueberries, and raspberries—a perfect balance of sweetness and tang in every bite.",
      price: 6.99
    },

    {
      img: "images/bowl_iceCream.png",
      title: "Triple Delight Ice Cream",
      description: "A luscious cup of ice cream with strawberry, chocolate, and vanilla flavors, topped with fresh fruits like strawberries and cherries—a treat for every craving.",
      price: 4.99
    },

    {
      img: "images/ice_cream.png",
      title: "Classic Scoop Selection",
      description: "A delightful assortment of ice cream scoops in a variety of flavors—simple, refreshing, and perfect for any sweet tooth.",
      price: 3.99
    },

    {
      img: "images/crepe.png",
      title: "Decadent Crepes",
      description: "Thin, soft crepes filled with your favorite ingredients—sweet or savory—topped with fruits, chocolate, or syrup for a perfect treat.",
      price: 5.99
    },

    {
      img: "images/pancake.png",
      title: "Fluffy Pancake Stack",
      description: "A stack of warm, fluffy pancakes drizzled with syrup and topped with fresh fruits—a breakfast classic turned irresistible treat.",
      price: 5.49
    }
  ],
  beverages: [
    {
      img: "images/glass_juice.png",
      title: "Fresh Fruit Juice Selection",
      description: "A refreshing glass of juice bursting with flavors like lemon, orange, peach, and cherry—perfect for quenching your thirst and energizing your day.",
      price: 3.49
    },

    {
      img: "images/natural_juice.png",
      title: "Pure & Natural Juices",
      description: "Freshly squeezed juices from the finest fruits—orange, lemon, strawberry, pear, and more—for a healthy and refreshing taste straight from nature.",
      price: 4.49
    },

    {
      img: "images/can_of_juice.png",
      title: "Assorted Fruit Juices",
      description: "A colorful selection of canned juices in flavors like apple, grape, orange, pineapple, peach, muscat, melon, and mango—ready to enjoy anytime, anywhere.",
      price: 2.99
    }
  ]
};

for (const [key, value] of Object.entries(menu)) {
    section.innerHTML += ` <div id="${key}" class="burgers-container">
            <h1 class="title-menu"> ${key} </h1>
            <div class="grid-container">
               ${value.map(function(val, i){
                return `<div class="card" id="${i}">
                    <img src=${val.img} alt="">
                    <h2>${val.title}</h2>
                    <p class="price">${val.price}</p>
                    <div class="quantity">
                        <div class="add-to-cart">
                            <i class="fas fa-shopping-cart"></i> Add to cart
                        </div>
                    </div>
                </div>`
               }).join("")}
            </div>
        </div>` 
}

const cardTitles = document.querySelectorAll(".card h2");
const body = document.querySelector("body");

cardTitles.forEach(function(title){
  title.addEventListener("click", function(e){
    e.stopPropagation();

    const card = title.parentElement;
    const categorie = card.parentElement.parentElement.getAttribute("id");
    const description = menu[categorie][card.id].description;

    // Créer la modal
    const modalDiv = document.createElement("div");
    modalDiv.classList.add("bg-modal");

    modalDiv.innerHTML = `
      <div class="modal-card">
        <h2>${title.textContent}</h2>
        <p>${description}</p>
        <button class="close-btn">&times;</button>
      </div>
    `;

    body.appendChild(modalDiv);

    // Fermer la modal avec le bouton X
    modalDiv.querySelector(".close-btn").addEventListener("click", function(){
      modalDiv.remove();
    });

    // Fermer la modal si clic sur le fond
    modalDiv.addEventListener("click", function(event){
      if(event.target === modalDiv) modalDiv.remove();
    });
  });
});

let cart = JSON.parse(localStorage.getItem("cart")) || []; // récupérer le panier existant

const addToCartButtons = document.querySelectorAll(".add-to-cart"); // <-- ici

addToCartButtons.forEach(function(btn){
    btn.addEventListener("click", function(e){
        e.stopPropagation();
        
        const card = btn.closest(".card"); // remonter jusqu'à la card parente
        const categorie = card.parentElement.parentElement.getAttribute("id");
        const burgerId = card.id;

        const item = menu[categorie][burgerId];

        cart.push(item); 
        localStorage.setItem("cart", JSON.stringify(cart)); 

        alert(`${item.title} ajouté au panier !`);
    });
});

