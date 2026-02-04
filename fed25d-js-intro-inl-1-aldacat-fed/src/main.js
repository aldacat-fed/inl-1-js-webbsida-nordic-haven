import "./style.css";

// ============================
// PRODUKTER (DATA)
// ============================

const products = [
  {
    id: 1,
    name: "Trådlösa Hörlurar",
    price: 499,
    rating: 4.6,
    category: "Elektronik",
    image: "./img/horlurar.jpg", 
    
  },
  {
    id: 2,
    name: "Bluetooth Högtalare",
    price: 699,
    rating: 4.4,
    category: "Elektronik",
    image: "./img/hogtalare.jpg",
  },
  {
    id: 3,
    name: "USB-C Laddare",
    price: 199,
    rating: 4.2,
    category: "Elektronik",
    image: "./img/laddare.jpg",
  },

  {
    id: 4,
    name: "Keramisk Kaffemugg",
    price: 129,
    rating: 4.1,
    category: "Hem",
    image: "./img/mugg.jpg",
  },
  {
    id: 5,
    name: "Doftljus",
    price: 249,
    rating: 4.7,
    category: "Hem",
    image: "./img/doftljus.jpg",
  },
  {
    id: 6,
    name: "Bordslampa",
    price: 599,
    rating: 4.3,
    category: "Hem",
    image: "./img/bordslampa.jpg", 
  },

  {
    id: 7,
    name: "Ryggsäck",
    price: 799,
    rating: 4.8,
    category: "Accessoarer",
    image: "./img/ryggsack.jpg",
  },
  {
    id: 8,
    name: "Solglasögon",
    price: 299,
    rating: 4.0,
    category: "Accessoarer",
    image: "./img/solglasogon.jpg",
  },
  {
    id: 9,
    name: "Klocka",
    price: 1199,
    rating: 4.5,
    category: "Accessoarer",
    image: "./img/klocka.jpg",
  },
  {
    id: 10,
    name: "Plånbok",
    price: 349,
    rating: 4.2,
    category: "Accessoarer",
    image: "./img/planbok.jpg",
  },
];

// ============================
// VISA PRODUKTER
// ============================

const productContainer = document.querySelector("#products");

function showProducts(productList) {
  productContainer.innerHTML = "";

  productList.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add("product-card");

    productCard.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class= "product-img"/>
      <h3>${product.name}</h3>
      <p>Pris: ${product.price} kr</p>
      <p>Rating: ${product.rating}</p>
      <p>Kategori: ${product.category}</p>
      <button class="add" data-id="${product.id}">Lägg till</button>
    `;

    productContainer.appendChild(productCard);
  });
}

// Visa alla produkter när sidan laddas
showProducts(products);

// ============================
// FILTER
// ============================

document.querySelectorAll("button[data-category]").forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.category;

    const filteredProducts = products.filter(
      (product) => product.category === selectedCategory,
    );

    showProducts(filteredProducts);
  });
});

// ============================
// VISA ALLA
// ============================

document.querySelector("#showAll").addEventListener("click", () => {
  showProducts(products);
});

// ============================
// SORTERING 
// ============================

document.querySelector("#sort").addEventListener("change", (event) => {
  const selectedSort = event.target.value;
  const sortedProducts = [...products];

  if (selectedSort === "name") {
    sortedProducts.sort((firstProduct, secondProduct) =>
      firstProduct.name.localeCompare(secondProduct.name),
    );
  }

  if (selectedSort === "price") {
    sortedProducts.sort(
      (firstProduct, secondProduct) => firstProduct.price - secondProduct.price,
    );
  }

  if (selectedSort === "rating") {
    sortedProducts.sort(
      (firstProduct, secondProduct) =>
        secondProduct.rating - firstProduct.rating,
    );
  }

  if (selectedSort === "category") {
    sortedProducts.sort((firstProduct, secondProduct) =>
      firstProduct.category.localeCompare(secondProduct.category),
    );
  }

  showProducts(sortedProducts);
});

// ============================
// VARUKORG
// ============================

const cart = [];
const cartContainer = document.querySelector("#cart");
const totalElement = document.querySelector("#total");

function showCart() {
  cartContainer.innerHTML = "";

  cart.forEach((item) => {
    const row = document.createElement("div");

    row.innerHTML = `
      <strong>${item.name}</strong><br>
      Pris: ${item.price} kr<br>
      Antal: ${item.amount}
      <button data-id="${item.id}" class="plus">+</button>
      <button data-id="${item.id}" class="minus">−</button>
    `;

    cartContainer.appendChild(row);
  });

  updateTotal();
}

// ============================
// LÄGG TILL I VARUKORG
// ============================

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("add")) {
    const id = Number(event.target.dataset.id);

    const product = products.find((p) => p.id === id);
    const cartItem = cart.find((item) => item.id === id);

    if (cartItem) {
      cartItem.amount += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        amount: 1,
      });
    }

    showCart();
  }
});

// ============================
// ÄNDRA ANTAL I VARUKORG
// ============================

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("plus")) {
    const id = Number(event.target.dataset.id);
    const item = cart.find((i) => i.id === id);

    if (item) {
      item.amount += 1;
      showCart();
    }
  }

  if (event.target.classList.contains("minus")) {
    const id = Number(event.target.dataset.id);
    const item = cart.find((i) => i.id === id);

    if (item) {
      item.amount -= 1;

      if (item.amount === 0) {
        const index = cart.indexOf(item);
        cart.splice(index, 1);
      }

      showCart();
    }
  }
});

// ============================
// TOTALSUMMA
// ============================

function updateTotal() {
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.amount;
  });

  totalElement.textContent = `Totalt: ${total} kr`;

  totalElement.classList.add("total-updated");
  setTimeout(() => {
    totalElement.classList.remove("total-updated");
  }, 300);
}

// ============================
// REGEX
// ============================

const regex = {
  zip: /^\d{3}\s?\d{2}$/,
  phone: /^(\+46|0)7\d{8}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ssn: /^\d{6}[-+]?\d{4}$/,
};

// ============================
// BETALSÄTT - VISA/DÖLJ
// ============================

const paymentRadios = document.querySelectorAll("input[name='payment']");
const cardFields = document.querySelector("#cardFields");
const invoiceFields = document.querySelector("#invoiceFields");

paymentRadios.forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value === "invoice") {
      invoiceFields.hidden = false;
      cardFields.hidden = true;
    } else {
      invoiceFields.hidden = true;
      cardFields.hidden = false;
    }
    validateForm();
  });
});

// ============================
// FORMULÄRVALIDERING
// ============================

const form = document.querySelector("#orderForm");
const submitBtn = document.querySelector("#submitBtn");

function validateField(input, regex, message) {
  const error = input.nextElementSibling;
  if (!regex.test(input.value)) {
    input.classList.add("error");
    error.textContent = message;
    return false;
  }
  input.classList.remove("error");
  error.textContent = "";
  return true;
}

function validateForm() {
  let valid = true;

  valid &= validateField(zip, regex.zip, "Fel postnummer");
  valid &= validateField(phone, regex.phone, "Fel mobilnummer");
  valid &= validateField(email, regex.email, "Fel e-post");

  if (document.querySelector("input[name='payment']:checked").value === "invoice") {
    valid &= validateField(ssn, regex.ssn, "Fel personnummer");
  }

  if (!gdpr.checked) valid = false;
  if (cart.length === 0) valid = false;

  submitBtn.disabled = !valid;
}

form.addEventListener("input", validateForm);

// ============================
// MÅNDAGSRABBAT
// ============================

function mondayDiscount(total) {
  const now = new Date();
  if (now.getDay() === 1 && now.getHours() < 10) {
    return total * 0.9;
  }
  return total;
}

// ============================
// HELGPÅSLAG
// ============================
function weekendMarkup(price) {
  const now = new Date();
  const day = now.getDay();
  const hour = now.getHours();

  if (
    (day === 5 && hour >= 15) ||
    day === 6 ||
    day === 0 ||
    (day === 1 && hour < 3)
  ) {
    return price * 1.15;
  }
  return price;
}
// ============================
// FAKTURA EJ TILLÅTEN > 800 KR
// ============================

function checkInvoiceLimit(total) {
  const invoice = document.querySelector("input[value='invoice']");
  invoice.disabled = total > 800;
}

// ============================
// FRAKT
// ============================

function calculateShipping(totalItems, totalPrice) {
  if (totalItems > 15) return 0;
  return 25 + totalPrice * 0.1;
}

// ============================
// 15-MINUTERSTIMER
// ============================

setTimeout(() => {
  alert("Tiden för beställningen har gått ut.");
  cart.length = 0;
  showCart();
  form.reset();
  submitBtn.disabled = true;
}, 15 * 60 * 1000);

// ============================
// RENSA BESTÄLLNING
// ============================

document.querySelector("#resetBtn").addEventListener("click", () => {
  cart.length = 0;
  showCart();
  form.reset();
  submitBtn.disabled = true;
});