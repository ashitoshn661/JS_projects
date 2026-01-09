document.addEventListener("DOMContentLoaded", () => {
  let productList = document.getElementById("product-list");
  let cartItems = document.getElementById("cart-items");
  let emptyCart = document.getElementById("empty-cart");
  let cartTotal = document.getElementById("cart-total");
  let checkOutButton = document.getElementById("checkout-btn");
  let total = document.getElementById("total-price");

  let productArray = [
    { id: 1, name: "Pants", price: 1000 },
    { id: 2, name: "Watch", price: 2500 },
    { id: 3, name: "mobile", price: 45000 },
  ];

  let cart = [];

  productArray.forEach((element) => {
    const a = document.createElement("div");
    a.classList.add("product");
    a.innerHTML = `<span>${element.name} ${element.price}</span>
    <button data-id="${element.id}">add to cart</button>`;
    productList.appendChild(a);
  });

  productList.addEventListener("click", (e) => {
    console.log("event added");
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = productArray.find((p) => p.id === productId);
      addToCart(product);
    }
    // if (event.target.tagname === "BUTTON") {
    //         console.log("button clicked event occured")
    //   const productId = parseInt(event.target.getAttribute("data-id"));
    //   const product = productArray.find(p => p.id == productId);
    //   addToCart(product);
    //   console.log("Product sadded")
  });

  function addToCart(product) {
    cart.push(product);
    console.log("cart created");
    cartItems.innerHTML = "";
    renderCartElements();
  }

  function renderCartElements() {
    cartItems.innerHTML = "";
    let totalAmount = 0;
    console.log("in renderelements");

    if (cart.length) {
      emptyCart.classList.add("hidden");
      cartTotal.classList.remove("hidden");

      console.log("in renderelements if");
      cart.forEach((product) => {
        totalAmount += product.price;
        const div = document.createElement("div");
        div.innerHTML = `<span>${product.name} ${product.price}</span> 
        <button data-id="${product.id}">Delete</button>`;
        div.classList.add("product");
        cartItems.appendChild(div);
        total.textContent = `$${totalAmount}`;
      });
    } else {
      console.log("Inside else");
      emptyCart.classList.remove("hidden");
      cartTotal.classList.add("hidden");
    }
  }

  cartItems.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const itemId = parseInt(e.target.getAttribute("data-id"));
      const item = cart.find((p) => p.id === itemId);
      deletFromCart(item);
    }
  });

  function deletFromCart(item) {
    cart = cart.filter((p) => p.id !== item.id);
    renderCartElements();
  }

  checkOutButton.addEventListener("click", () => {
    cart = [];
    renderCartElements();
  });
});
