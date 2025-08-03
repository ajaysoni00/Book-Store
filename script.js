const storeTab = document.querySelector(".storeTab");
const store = document.querySelector(".store");
const adminTab = document.querySelector(".adminTab");
const admin = document.querySelector(".admin");
const cartTab = document.querySelector(".cartTab");
const cart = document.querySelector(".cart");
const searchBar = store.querySelector(".searchBar");
const searchInput = searchBar.querySelector("input");
const alertTag = document.querySelector(".alert");
const notificationBar = document.querySelector(".notification");
const showPassBtn = document.querySelector(".showSec");
const adminLogin = document.querySelector(".logIn");
const adminLoggedIn = document.querySelector(".loggedIn");
const fullCart = cart.querySelector(".fullCart");
const emptyCart = cart.querySelector(".emptyCart");
const cartItem = fullCart.querySelector(".cartItem");
let totalBooks = [];

const books = [
  {
    name: "Eloquent JavaScript",
    description:
      "A modern introduction to programming using JavaScript, ideal for mastering core concepts.",
    price: 19.99,
    quantity: 0,
  },
  {
    name: "You Don’t Know JS (Yet)",
    description:
      "A deep dive into JavaScript's mechanics, perfect for understanding how JS truly works.",
    price: 25.5,
    quantity: 0,
  },
  {
    name: "Clean Code",
    description:
      "A guide to writing cleaner, more maintainable code, highly recommended for developers.",
    price: 29.99,
    quantity: 0,
  },
  {
    name: "JavaScript: The Good Parts",
    description:
      "A classic book highlighting the elegant and powerful parts of JavaScript.",
    price: 15.0,
    quantity: 0,
  },
  {
    name: "HTML and CSS: Design and Build Websites",
    description:
      "Beautifully designed and beginner-friendly book for learning web design.",
    price: 21.75,
    quantity: 0,
  },
  {
    name: "The Pragmatic Programmer",
    description:
      "Covers essential development practices, tools, and philosophies to become a better coder.",
    price: 34.99,
    quantity: 0,
  },
  {
    name: "Learning Web Design",
    description:
      "Covers HTML, CSS, and responsive web design from scratch. Great for building solid foundations.",
    price: 27.99,
    quantity: 0,
  },
];
function insertBook(books) {
  for (const book of books) {
    totalBooks.push(book);
    let bookElement = document.createElement("div");
    bookElement.classList.add("book");
    bookElement.innerHTML = `<div class="bookInfo">
    <p class="bookName">${book.name}</p>
    <p class="bookDescription">${book.description}</p>
    <p class="price">$${book.price}</p>
     </div>
    <div class="addToCart">
    <p>Add to cart</p>
            <div class="counter none">
            <button class="decrement">-</button>
              <span class="counterDisplay">1</span>
              <button class="increment">+</button>
              </div>
              </div>`;
    const addToCart = bookElement.querySelector(".addToCart");
    const addToCartBtn = addToCart.querySelector("p");
    const counter = addToCart.querySelector(".counter");
    const decrementBtn = counter.querySelector(".decrement");
    const incrementBtn = counter.querySelector(".increment");
    const counterDisplay = counter.querySelector(".counterDisplay");

    // Show counter, hide add to cart
    addToCartBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      addToCartBtn.classList.add("none");
      counter.classList.remove("none");
      checkAlertStatus();
      book.quantity++;
      updateCart();
    });

    // Decrement button
    decrementBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      let count = parseInt(counterDisplay.textContent);
      if (count <= 1) {
        counter.classList.add("none");
        addToCartBtn.classList.remove("none");
        book.quantity--;
        updateCart();
      } else {
        count--;
        counterDisplay.textContent = count;
        updateCart();
        book.quantity--;
        updateCart();
      }
    });

    // Increment button
    incrementBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      let count = parseInt(counterDisplay.textContent);
      count++;
      counterDisplay.textContent = count;
      checkAlertStatus();
      book.quantity++;
      updateCart();
    });

    store.insertBefore(bookElement, searchBar.nextElementSibling);
  }
}
insertBook(books);

//===========TAB SWITCHING FUNCTIONALITY============

storeTab.addEventListener("click", (e) => {
  e.stopPropagation();
  store.classList.remove("none");
  storeTab.classList.add("activeTab");
  admin.classList.add("none");
  adminTab.classList.remove("activeTab");
  cart.classList.add("none");
  cartTab.classList.remove("activeTab");
});
adminTab.addEventListener("click", (e) => {
  e.stopPropagation();
  store.classList.add("none");
  storeTab.classList.remove("activeTab");
  admin.classList.remove("none");
  adminTab.classList.add("activeTab");
  cart.classList.add("none");
  cartTab.classList.remove("activeTab");
});
cartTab.addEventListener("click", (e) => {
  e.stopPropagation();
  store.classList.add("none");
  storeTab.classList.remove("activeTab");
  admin.classList.add("none");
  adminTab.classList.remove("activeTab");
  cart.classList.remove("none");
  cartTab.classList.add("activeTab");
});

searchInput.addEventListener("input", (e) => {
  e.stopPropagation();
  let searchValue = e.target.value.toLowerCase();
  let books = store.querySelectorAll(".book");

  for (const book of books) {
    let title = book.querySelector(".bookName").textContent.toLowerCase();
    let description = book
      .querySelector(".bookDescription")
      .textContent.toLowerCase();
    let result =
      title.includes(searchValue) || description.includes(searchValue);
    book.style.display = result ? "block" : "none";
  }
});

function checkAlertStatus() {
  let books = store.querySelectorAll(".book");
  let anyVisible = false;
  for (const book of books) {
    let counter = book.querySelector(".counter");
    if (counter.classList.contains("none")) {
      anyVisible = false;
    } else if (!counter.classList.contains("none")) {
      anyVisible = true;
      break;
    }
  }
  if (anyVisible) {
    alertTag.classList.remove("none");
    notificationBar.classList.add("show");
    setTimeout(() => {
      notificationBar.classList.remove("show");
    }, 1500);
  } else {
    alertTag.classList.add("none");
  }
}

showPassBtn.querySelector("button").addEventListener("click", () => {
  const btn = showPassBtn.querySelector("button");
  let passInput = document.querySelector("#password");
  if (passInput.type === "password") {
    passInput.type = "text";
    btn.textContent = "Hide Password";
  } else {
    passInput.type = "password";
    btn.textContent = "Show Password";
  }
});

const loginForm = adminLogin.querySelector("#loginForm");
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  e.stopPropagation();
  let username = adminLogin.querySelector("#username").value;
  let password = adminLogin.querySelector("#password").value;

  if (username === "ajay" && password === "1234") {
    adminLogin.classList.add("none");
    adminLoggedIn.classList.remove("none");
    alert("YOU ARE LOGGED IN TO THE ADMIN PANEL!!");
    loginForm.reset();
  } else {
    alert("Invalid username or password");
  }
});

const logoutBtn = adminLoggedIn.querySelector("#logOut");
logoutBtn.addEventListener("click", () => {
  let descision = confirm("ARE YOU SURE TO LOGOUT!");
  if (descision) {
    adminLoggedIn.classList.add("none");
    adminLogin.classList.remove("none");
  }
});
const addBookForm = adminLoggedIn.querySelector("#addBookForm");
addBookForm.addEventListener("submit", (e) => {
  e.preventDefault();
  e.stopPropagation();
  let bookNameInput = adminLoggedIn.querySelector("#bookName").value;
  let bookPriceInput = parseFloat(
    adminLoggedIn.querySelector("#bookPrice").value
  );
  let bookDescriptionInput = adminLoggedIn
    .querySelector("#bookDescription")
    .value.trim();

  let newBook = [
    {
      name: bookNameInput,
      description: bookDescriptionInput,
      price: bookPriceInput,
      quantity: 0,
    },
  ];
  insertBook(newBook);
  addBookForm.reset();
  storeTab.click();
  notificationBar.textContent = "Book Added Successfully";
  notificationBar.classList.add("show");
  setTimeout(() => {
    notificationBar.classList.remove("show");
    notificationBar.textContent = "Book added to Cart!";
  }, 2500);
});
let grandTotal = document.querySelector(".grandTotal span");
function updateCart() {
  cartItem.innerHTML = "";
  let total = 0;
  let hasItems = false;

  for (const book of totalBooks) {
    if (book.quantity > 0) {
      hasItems = true;
      cartItem.innerHTML += `
        <div class="bookInCart">
          <div class="cartBook">${book.name} (x${book.quantity})</div>
          <div class="bookTotal">$${(book.price * book.quantity).toFixed(
            2
          )}</div>
        </div>`;
      total += book.quantity * book.price;
    }
  }

  if (hasItems) {
    emptyCart.classList.add("none");
    fullCart.classList.remove("none");
  } else {
    emptyCart.classList.remove("none");
    fullCart.classList.add("none");
  }

  grandTotal.textContent = `$${total.toFixed(2)}`;
}
