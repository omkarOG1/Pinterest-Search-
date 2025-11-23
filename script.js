const foods = [
  {
    title: "Margherita Pizza",
    description:
      "Classic thin-crust pizza with tomatoes, mozzarella and basil.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Miso Ramen",
    description:
      "Japanese noodle soup with miso broth, veggies and tender pork.",
    image:
      "https://images.unsplash.com/photo-1526318896980-cf78c088247c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Mango Smoothie",
    description: "Fresh blended mango drink with ice and creamy texture.",
    image: "https://images.unsplash.com/photo-1497534446932-c925b458314e",
  },

  {
    title: "Sushi Platter",
    description: "Assorted fresh sushi rolls served with soy and wasabi.",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  },
  {
    title: "Steak Bowl",
    description: "Grilled steak slices served on warm seasoned rice.",
    image:
      "https://images.unsplash.com/photo-1706650616334-97875fae8521?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Strawberry Pancakes",
    description: "Fluffy pancakes topped with fresh strawberries and syrup.",
    image:
      "https://plus.unsplash.com/premium_photo-1693183383258-e7101d001514?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  {
    title: "Cheeseburger",
    description: "Beef patty with melted cheese, lettuce and toasted buns.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    title: "Chicken Biryani",
    description: "Spiced basmati rice cooked with tender chicken pieces.",
    image:
      "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    title: "Chocolate Donut",
    description: "Soft ring donut covered in smooth chocolate glaze.",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe",
  },

  {
    title: "Pasta Alfredo",
    description: "Creamy white-sauce pasta with parmesan and garlic.",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e",
  },
];

let showcards = () => {
  let section1 = document.querySelector(".section-1");

  foods.forEach((obj) => {
    // create card
    let card = document.createElement("div");
    card.classList.add("card");

    // create image
    let img = document.createElement("img");
    img.src = obj.image;

    // create text container
    let textBox = document.createElement("div");
    textBox.classList.add("card-text");

    let title = document.createElement("h2");

    title.textContent = obj.title;

    let desc = document.createElement("p");
    desc.textContent = obj.description;

    // assemble card

    textBox.appendChild(title);
    textBox.appendChild(desc);
    card.appendChild(img);
    card.appendChild(textBox);

    section1.appendChild(card);
  });
};

showcards();

let handelinputFunction = () => {
  let input = document.querySelector("#input-box");
  let overlay = document.querySelector(".overlay");
  let suggestion = document.querySelector(".suggestion");

  input.addEventListener("focus", () => {
    overlay.style.display = "block";
  });
  input.addEventListener("blur", () => {
    overlay.style.display = "none";
    suggestion.style.display = "none";
  });

  input.addEventListener("input", () => {
    let q = input.value.toLowerCase().trim();

    // FIX: hide suggestions when empty
    if (q === "") {
      suggestion.style.display = "none";
      suggestion.innerHTML = "";
      return;
    }
    let filteredArray = foods.filter((obj) =>
      obj.title.toLowerCase().startsWith(q)
    );
    
      if (filteredArray.length === 0) {
    suggestion.style.display = "none";
    suggestion.innerHTML = "";
    return;
  }

     let ul = document.createElement("ul");
    filteredArray.forEach((obj) => {
      let li =document.createElement("li");
      li.innerHTML=`<i class="ri-search-line"></i>${obj.title}`
      ul.appendChild(li);
    });
    suggestion.innerHTML = "";
    suggestion.appendChild(ul)
    suggestion.style.display = "block";

   

   

    
  });
};

handelinputFunction();
