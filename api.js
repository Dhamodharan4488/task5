let ApiLink = "https://fakestoreapi.com/products/"
let Api = document.querySelector(".Api")
let searchInput = document.querySelector("#search");
let sortSelect = document.querySelector("#sort");
let categorySelect = document.querySelector("#category");

let allProducts=[];

Api.innerHTML = "<h2>Loading...</h2>";    ///loading before api data loads

fetch(ApiLink)
  .then((res) => {
    
    return res.json();         ///convert json
  })
  .then((data) => {
    allProducts = data;
    populateCategories(data)
    displayProducts(data);
  })

  ///Handle api errors

  .catch((err) => {
    Api.innerHTML = "<h2>Failed to load data</h2>";
    console.error(err);
  });

function displayProducts(data){
    Api.innerHTML = "";


    ///Dynamic UI rendering
    
data.forEach((a)=>{ 

    let dynamicTag=document.createElement("div")
    dynamicTag.classList.add("dynamicTag")

    dynamicTag.innerHTML=`<h3>${a.title.slice(0, 50)}...</h3>
    <img src="${a.image}" alt="${a.category}" />
    <p class="price">₹${a.price}</p>
    <p>${a.description.slice(0, 60)}...</p>
    <button class="view">View More</button>
    <button class="cart">Add to Cart</button>`;

///view button add with alert

  dynamicTag.querySelector(".view").addEventListener("click", () => {
      alert(a.title + "\n\n" + a.description);
    });

 ///add to cart button

   dynamicTag.querySelector(".cart").addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      cart.push(a);
      localStorage.setItem("cart", JSON.stringify(cart));
      alert("Added to cart");
    });

    Api.appendChild(dynamicTag);

})   
}

///search the product

searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();
  let filtered = allProducts.filter((a) =>
    a.title.toLowerCase().includes(value)
  );
  displayProducts(filtered);
}); 

///sorting price low to high

sortSelect.addEventListener("change", () => {
  let sorted = [...allProducts];

  if (sortSelect.value === "low") {
    sorted.sort((b, c) => b.price - c.price);
  } else if (sortSelect.value === "high") {
    sorted.sort((b, c) => c.price - b.price);
  }

  displayProducts(sorted);
});

////filter catogories

function populateCategories(data) {
  let categories = [...new Set(data.map((a) => a.category))];

  categories.forEach((d) => {
    let option = document.createElement("option");
    option.value = d;
    option.textContent = d;
    categorySelect.appendChild(option);
  });
}

categorySelect.addEventListener("change", () => {
  let value = categorySelect.value;

  if (value === "all") {
    displayProducts(allProducts);
  } else {
    let filtered = allProducts.filter((a) => a.category === value);
    displayProducts(filtered);
  }

});


