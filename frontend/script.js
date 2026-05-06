




// ==== PRODUCTS DATA ====
const products = [
  {id:1, name:"Amber Oud", price:120, code:"A001", img:"images/d1.jpg", description:"Rich Arabic fragrance with amber and oud."},
  {id:2, name:"Rose Mystique", price:95, code:"R002", img:"images/d2.jpg", description:"Delicate rose scent with a hint of musk."},
  {id:3, name:"Sandalwood Essence", price:110, code:"S003", img:"images/d3.jpg", description:"Warm sandalwood and vanilla notes."},
  {id:5, name:"Citrus Paradise", price:85, code:"C005", img:"images/d5.jpg", description:"Fresh citrus and floral mix."},
  {id:6, name:"Vanilla Dream", price:90, code:"V006", img:"images/d6.jpg", description:"Sweet vanilla and amber notes."},
  {id:7, name:"Rose Mystique", price:95, code:"R002", img:"images/d2.jpg", description:"Delicate rose scent with a hint of musk."},
  {id:8, name:"Sandalwood Essence", price:110, code:"S003", img:"images/d3.jpg", description:"Warm sandalwood and vanilla notes."},
  {id:10, name:"Citrus Paradise", price:85, code:"C005", img:"images/d5.jpg", description:"Fresh citrus and floral mix."},
  {id:11, name:"Vanilla Dream", price:90, code:"V006", img:"images/d6.jpg", description:"Sweet vanilla and amber notes."},
  {id:12, name:"Rose Mystique", price:95, code:"R002", img:"images/d2.jpg", description:"Delicate rose scent with a hint of musk."},
  {id:13, name:"Sandalwood Essence", price:110, code:"S003", img:"images/d3.jpg", description:"Warm sandalwood and vanilla notes."},
  {id:15, name:"Citrus Paradise", price:85, code:"C005", img:"images/d5.jpg", description:"Fresh citrus and floral mix."},
  {id:16, name:"Vanilla Dream", price:90, code:"V006", img:"images/d6.jpg", description:"Sweet vanilla and amber notes."},
   {id:1, name:"Amber Oud", price:120, code:"A001", img:"images/d1.jpg", description:"Rich Arabic fragrance with amber and oud."},
  {id:2, name:"Rose Mystique", price:95, code:"R002", img:"images/d2.jpg", description:"Delicate rose scent with a hint of musk."},
  {id:3, name:"Sandalwood Essence", price:110, code:"S003", img:"images/d3.jpg", description:"Warm sandalwood and vanilla notes."},
  {id:5, name:"Citrus Paradise", price:85, code:"C005", img:"images/d5.jpg", description:"Fresh citrus and floral mix."},
  {id:6, name:"Vanilla Dream", price:90, code:"V006", img:"images/d6.jpg", description:"Sweet vanilla and amber notes."},
  {id:7, name:"Rose Mystique", price:95, code:"R002", img:"images/d2.jpg", description:"Delicate rose scent with a hint of musk."},
  {id:8, name:"Sandalwood Essence", price:110, code:"S003", img:"images/d3.jpg", description:"Warm sandalwood and vanilla notes."},
  {id:10, name:"Citrus Paradise", price:85, code:"C005", img:"images/d5.jpg", description:"Fresh citrus and floral mix."},
  {id:11, name:"Vanilla Dream", price:90, code:"V006", img:"images/d6.jpg", description:"Sweet vanilla and amber notes."},
  {id:12, name:"Rose Mystique", price:95, code:"R002", img:"images/d2.jpg", description:"Delicate rose scent with a hint of musk."},
  {id:13, name:"Sandalwood Essence", price:110, code:"S003", img:"images/d3.jpg", description:"Warm sandalwood and vanilla notes."},
  {id:15, name:"Citrus Paradise", price:85, code:"C005", img:"images/d5.jpg", description:"Fresh citrus and floral mix."},
  {id:16, name:"Vanilla Dream", price:90, code:"V006", img:"images/d6.jpg", description:"Sweet vanilla and amber notes."}
];

// ==== RENDER PRODUCTS ====
const productsContainer = document.getElementById('products');
products.forEach(product => {
  const prodDiv = document.createElement('div');
  prodDiv.className = 'product';
  prodDiv.innerHTML = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>£${product.price.toFixed(2)}</p>
    <button onclick="addToCart(${product.id})">Add to Cart</button>
  `;
  productsContainer.appendChild(prodDiv);
});

// ==== CART LOGIC ====
let cart = [];

function addToCart(id) {
  const prod = products.find(p => p.id === id);
  const item = cart.find(c => c.id === id);
  if(item){
    item.qty++;
  } else {
    cart.push({...prod, qty:1});
  }
  updateCart();
}

function updateCart() {
  const cartCount = document.getElementById('cart-count');
  const cartItemsPanel = document.getElementById('cart-items-panel');
  const cartTotalPanel = document.getElementById('cart-total-panel');

  cartCount.textContent = cart.reduce((acc, item) => acc + item.qty, 0);

  cartItemsPanel.innerHTML = '';
  cart.forEach(item => {
    const li = document.createElement('li');
    li.textContent = `${item.name} x${item.qty} - £${(item.price*item.qty).toFixed(2)}`;
    cartItemsPanel.appendChild(li);
  });

  cartTotalPanel.textContent = cart.reduce((acc, item) => acc + item.price*item.qty,0).toFixed(2);
}

function toggleCart() {
  document.getElementById('cart-panel').classList.toggle('open');
}

// ==== CHECKOUT MODAL ====







function openCheckoutModal() {
  if(cart.length === 0){
    alert("Cart is empty");
    return;
  }

  window.location.href = "https://buy.stripe.com/test_bJe5kvfCF5qO3701a9gfu00";
}


function openCheckoutModal() {
  if(cart.length === 0){
    alert("Cart is empty");
    return;
  }

  window.location.href = "https://buy.stripe.com/test_bJe5kvcqt2eC4b4065gfu01";
}














function closeCheckoutModal(){
  document.getElementById('checkout-modal').style.display='none';
}

function completeOrder(){
  alert('Thank you! Your order has been placed.');
  cart = [];
  updateCart();
  closeCheckoutModal();

  fetch("https://buy.stripe.com/test_bJe5kvcqt2eC4b4065gfu01", {
  method: "POST",
  body: JSON.stringify(cart)
});
}

// ==== SCROLL TO PRODUCTS ====
function scrollToProducts(){
  document.getElementById('products').scrollIntoView({behavior:'smooth'});
}

// ==== HERO SLIDER ====
let slideIndex = 0;
const slides = document.querySelectorAll('.slide');
function showSlide() {
  slides.forEach(s=> s.classList.remove('active'));
  slides[slideIndex].classList.add('active');
  slideIndex = (slideIndex+1)%slides.length;
}
setInterval(showSlide,4000);

// ==== FADE IN EFFECT ====
const faders = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
    }
  });
});
faders.forEach(fader=>observer.observe(fader));





// SAVE
localStorage.setItem("cart", JSON.stringify(cart));

// LOAD
cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCart();




function addToCart(id) {
  const prod = products.find(p => p.id === id);
  cart.push({...prod, qty:1});
  updateCart();

  alert(prod.name + " added to cart 🛒");
}







// CHECK COOKIE CONSENT
window.addEventListener("load", () => {
  const consent = localStorage.getItem("cookieConsent");
  if (!consent) {
    document.getElementById("cookie-banner").style.display = "flex";
  }
});







// REJECT
function rejectCookies() {
  localStorage.setItem("cookieConsent", "rejected");
  document.getElementById("cookie-banner").style.display = "none";

  console.log("Cookies rejected");
}






function acceptCookies() {
  localStorage.setItem("cookieConsent", "accepted");
  document.getElementById("cookie-banner").style.display = "none";

  loadAnalytics();
}

function loadAnalytics() {
  const script = document.createElement("script");
  script.src = "https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX";
  script.async = true;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXX');
}




// Open modal
document.querySelector('.account-login').addEventListener('click', () => {
  document.getElementById('account-modal').style.display = 'flex';
});

// Close modal
function closeAccountModal(){
  document.getElementById('account-modal').style.display = 'none';
}

// Example form submission (replace with real backend later)
document.getElementById('account-form').addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target[0].value;
  const password = e.target[1].value;
  
  alert(`Logged in as: ${email}`);
  document.getElementById('account-text').textContent = email.split('@')[0]; // show username
  closeAccountModal();
});



let isLogin = true;

// SWITCH LOGIN / SIGNUP
function toggleForm() {
  isLogin = !isLogin;

  document.getElementById("form-title").innerText = isLogin ? "Login" : "Create Account";
  document.getElementById("toggle-text").innerHTML = isLogin
    ? `New here? <span onclick="toggleForm()" style="color:var(--gold);cursor:pointer;">Create Account</span>`
    : `Already have an account? <span onclick="toggleForm()" style="color:var(--gold);cursor:pointer;">Login</span>`;
}

// OPEN MODAL
document.querySelector('.account-login').addEventListener('click', () => {
  document.getElementById('account-modal').style.display = 'flex';
});

// CLOSE MODAL
function closeAccountModal(){
  document.getElementById('account-modal').style.display = 'none';
}

// HANDLE LOGIN / SIGNUP
document.getElementById("account-form").addEventListener("submit", function(e){
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  let users = JSON.parse(localStorage.getItem("users")) || [];

  if(isLogin){
    // LOGIN
    const user = users.find(u => u.email === email && u.password === password);

    if(user){
      localStorage.setItem("currentUser", JSON.stringify(user));
      alert("Welcome back!");
      updateUserUI();
      closeAccountModal();
    } else {
      alert("Invalid login");
    }

  } else {
    // SIGNUP
    const exists = users.find(u => u.email === email);

    if(exists){
      alert("Account already exists");
      return;
    }

    const newUser = { email, password };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    alert("Account created!");
    updateUserUI();
    closeAccountModal();
  }
});

function updateUserUI(){
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if(user){
    document.getElementById("account-text").innerHTML = `
      ${user.email.split("@")[0]} 
      <span onclick="logout()" style="font-size:12px; cursor:pointer;">(Logout)</span>
    `;
  }
}

// RUN ON LOAD
window.addEventListener("load", updateUserUI);





function saveCart(){
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if(user){
    localStorage.setItem("cart_" + user.email, JSON.stringify(cart));
  }
}

function loadCart(){
  const user = JSON.parse(localStorage.getItem("currentUser"));
  if(user){
    cart = JSON.parse(localStorage.getItem("cart_" + user.email)) || [];
    updateCart();
  }
window.addEventListener("load", loadCart);}


function logout(){
  localStorage.removeItem("currentUser");
  location.reload();
}






