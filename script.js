
const WHATSAPP = "9779703922444";

const defaultMenu = [
 {id:1,name:"Margherita Pizza",cat:"Pizza",price:650,desc:"Tomato, mozzarella and fresh basil.",img:"https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=80"},
 {id:2,name:"Pepperoni Pizza",cat:"Pizza",price:780,desc:"Cheese, tomato and pepperoni.",img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=700&q=80"},
 {id:3,name:"Garden Veggie Pizza",cat:"Pizza",price:700,desc:"Fresh vegetables and melted cheese.",img:"https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=700&q=80"},
 {id:4,name:"Alfredo Pasta",cat:"Pasta",price:620,desc:"Creamy sauce, parmesan and herbs.",img:"https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=700&q=80"},
 {id:5,name:"Spaghetti Pomodoro",cat:"Pasta",price:560,desc:"Tomato sauce, garlic and basil.",img:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80"},
 {id:6,name:"Penne Arrabbiata",cat:"Pasta",price:590,desc:"Penne with a spicy tomato sauce.",img:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=700&q=80"},
 {id:7,name:"Garlic Bread",cat:"Starters",price:250,desc:"Toasted bread with garlic butter.",img:"https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?auto=format&fit=crop&w=700&q=80"},
 {id:8,name:"Bruschetta",cat:"Starters",price:320,desc:"Toasted bread, tomato and basil.",img:"https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?auto=format&fit=crop&w=700&q=80"},
 {id:9,name:"Potato Wedges",cat:"Starters",price:280,desc:"Crispy seasoned potato wedges.",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=700&q=80"},
 {id:10,name:"Grilled Chicken",cat:"Mains",price:850,desc:"Herb-seasoned chicken and vegetables.",img:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=80"},
 {id:11,name:"Mushroom Risotto",cat:"Mains",price:720,desc:"Creamy rice with mushrooms.",img:"https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=700&q=80"},
 {id:12,name:"Tiramisu",cat:"Desserts",price:380,desc:"Coffee-flavoured Italian dessert.",img:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=700&q=80"},
 {id:13,name:"Chocolate Brownie",cat:"Desserts",price:300,desc:"Rich chocolate brownie.",img:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80"},
 {id:14,name:"Fresh Lemonade",cat:"Drinks",price:180,desc:"Fresh and refreshing lemonade.",img:"https://images.unsplash.com/photo-1513558161293-c64b8b0fcb20?auto=format&fit=crop&w=700&q=80"},
 {id:15,name:"Iced Coffee",cat:"Drinks",price:220,desc:"Chilled coffee with a smooth finish.",img:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=80"}
];

function load(key, fallback) {
 try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
 catch { return fallback; }
}

let menu = load("skMenu", defaultMenu);
let cart = [];
let reviews = load("skReviews", [
 {name:"A happy guest",rating:5,comment:"A lovely place for a relaxed meal."},
 {name:"Food lover",rating:5,comment:"A welcoming atmosphere and delicious food."}
]);

let category = "All";
const money = n => "Rs. " + Number(n).toLocaleString("en-IN");

function renderMenu() {
 const search = document.getElementById("search").value.toLowerCase();
 const items = menu.filter(x =>
  (category === "All" || x.cat === category) &&
  (x.name + x.desc + x.cat).toLowerCase().includes(search)
 );

 document.getElementById("menuGrid").innerHTML = items.map(x => `
  <article class="menu-card">
   <img src="${x.img}" alt="${x.name}" loading="lazy">
   <div class="body">
    <h3>${x.name}</h3><p>${x.desc}</p>
    <div class="menu-bottom">
     <span class="price">${money(x.price)}</span>
     <button class="add" data-add="${x.id}">+ ADD</button>
    </div>
   </div>
  </article>`).join("") || "<p>No matching dishes found.</p>";
}

document.getElementById("filters").onclick = e => {
 if (!e.target.dataset.cat) return;
 category = e.target.dataset.cat;
 document.querySelectorAll("#filters button").forEach(b =>
  b.classList.toggle("active", b === e.target)
 );
 renderMenu();
};
document.getElementById("search").oninput = renderMenu;
renderMenu();

document.getElementById("menuGrid").onclick = e => {
 const id = Number(e.target.dataset.add);
 if (!id) return;
 const item = cart.find(x => x.id === id);
 item ? item.qty++ : cart.push({id,qty:1});
 renderCart();
};

function renderCart() {
 const box = document.getElementById("cartItems");
 box.innerHTML = cart.length ? cart.map(x => {
  const item = menu.find(y => y.id === x.id);
  return `<div class="cart-line">
   <span>${item.name}<br>${money(item.price)} × ${x.qty}</span>
   <span>
    <button data-minus="${x.id}">−</button>
    ${x.qty}
    <button data-plus="${x.id}">+</button>
    <button data-remove="${x.id}">×</button>
   </span>
  </div>`;
 }).join("") : "<p>Your cart is empty.</p>";

 const total = cart.reduce((sum,x) =>
  sum + menu.find(y => y.id === x.id).price * x.qty,0
 );
 document.getElementById("total").textContent = "Total: " + money(total);
 document.getElementById("cartCount").textContent =
  cart.reduce((sum,x) => sum + x.qty,0);
}

document.getElementById("cartItems").onclick = e => {
 const b = e.target;
 const id = Number(b.dataset.plus || b.dataset.minus || b.dataset.remove);
 const item = cart.find(x => x.id === id);
 if (!item) return;
 if (b.dataset.plus) item.qty++;
 if (b.dataset.minus) item.qty--;
 if (b.dataset.remove || item.qty <= 0) cart = cart.filter(x => x.id !== id);
 renderCart();
};

function openModal(id) {
 document.getElementById(id).classList.add("show");
}
function closeModal(id) {
 document.getElementById(id).classList.remove("show");
}
document.getElementById("cartButton").onclick = () => openModal("cartModal");
document.getElementById("openCart").onclick = () => openModal("cartModal");
document.getElementById("adminOpen").onclick = () => {
 renderAdmin("overview");
 openModal("adminModal");
};
document.querySelectorAll(".close").forEach(b =>
 b.onclick = () => closeModal(b.dataset.close)
);
document.querySelectorAll(".modal").forEach(m =>
 m.onclick = e => { if (e.target === m) closeModal(m.id); }
);

document.getElementById("orderType").onchange = e => {
 const delivery = e.target.value === "Delivery";
 document.getElementById("address").classList.toggle("hidden", !delivery);
 document.getElementById("address").required = delivery;
};

document.getElementById("orderForm").onsubmit = e => {
 e.preventDefault();
 if (!cart.length) return alert("Your cart is empty.");

 const type = document.getElementById("orderType").value;
 const name = document.getElementById("customerName").value;
 const phone = document.getElementById("customerPhone").value;
 const address = document.getElementById("address").value;

 const lines = cart.map(x => {
  const item = menu.find(y => y.id === x.id);
  return `${item.name} × ${x.qty} = ${money(item.price*x.qty)}`;
 }).join("\n");

 const total = cart.reduce((s,x) =>
  s + menu.find(y => y.id === x.id).price*x.qty,0);

 const message = `Hello Samir KO Restro! I want to place an order.
Order type: ${type}
Name: ${name}
Phone: ${phone}
${type === "Delivery" ? "Address: "+address : ""}

Items:
${lines}

Total: ${money(total)}
Instructions: ${document.getElementById("orderNotes").value || "None"}

Please confirm my order.`;

 window.open("https://wa.me/" + WHATSAPP + "?text=" +
  encodeURIComponent(message), "_blank");
};

document.getElementById("date").min = new Date().toISOString().split("T")[0];

document.getElementById("reservationForm").onsubmit = e => {
 e.preventDefault();
 const d = Object.fromEntries(new FormData(e.target));
 const message = `Hello Samir KO Restro! Reservation request:
Name: ${d.name}
Phone: ${d.phone}
Date: ${d.date}
Time: ${d.time}
Guests: ${d.guests}
Notes: ${d.notes || "None"}
Please confirm availability.`;
 window.open("https://wa.me/" + WHATSAPP + "?text=" +
  encodeURIComponent(message), "_blank");
};

function renderReviews() {
 document.getElementById("reviewList").innerHTML = reviews.slice(-6).reverse().map(r => `
  <article class="review-card">
   <div class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>
   <p>“${r.comment}”</p><b>${r.name}</b>
  </article>`).join("");
}
renderReviews();

document.getElementById("reviewForm").onsubmit = e => {
 e.preventDefault();
 const d = Object.fromEntries(new FormData(e.target));
 reviews.push({name:d.name,rating:Number(d.rating),comment:d.comment});
 localStorage.setItem("skReviews",JSON.stringify(reviews));
 renderReviews();
 e.target.reset();
 alert("Thank you! Your review is saved in this browser demo.");
};

document.getElementById("navToggle").onclick = () =>
 document.getElementById("nav").classList.toggle("open");

document.querySelectorAll("#nav a").forEach(a =>
 a.onclick = () => document.getElementById("nav").classList.remove("open")
);

document.getElementById("year").textContent = new Date().getFullYear();

function renderAdmin(tab) {
 const area = document.getElementById("adminContent");
 document.querySelectorAll(".admin-tabs button").forEach(b =>
  b.style.background = b.dataset.tab === tab ? "#c9a45c" : "white"
 );

 if (tab === "overview") {
  area.innerHTML = `
   <h3>Restaurant overview</h3>
   <p>Menu items: ${menu.length}</p>
   <p>Saved reviews: ${reviews.length}</p>
   <p>Current cart items: ${cart.reduce((s,x)=>s+x.qty,0)}</p>
   <p>Orders are sent directly through WhatsApp and are not stored here.</p>`;
 }

 if (tab === "menu") {
  area.innerHTML = `
   <h3>Add a menu item</h3>
   <div class="admin-editor">
    <input id="newName" placeholder="Dish name">
    <select id="newCat">
     <option>Pizza</option><option>Pasta</option><option>Starters</option>
     <option>Mains</option><option>Desserts</option><option>Drinks</option>
    </select>
    <input id="newPrice" type="number" placeholder="Price in NPR">
    <input id="newImg" placeholder="Image URL">
    <input id="newDesc" placeholder="Description">
   </div>
   <button class="btn" id="addItem">ADD ITEM</button>
   ${menu.map(x => `<div class="admin-row">
    <span>${x.name} · ${money(x.price)}</span>
    <button data-delete="${x.id}">Remove</button>
   </div>`).join("")}`;
 }

 if (tab === "reviews") {
  area.innerHTML = reviews.map((r,i) => `
   <div class="admin-row">
    <span>${r.name} · ${"★".repeat(r.rating)}<br>${r.comment}</span>
    <button data-review-delete="${i}">Remove</button>
   </div>`).join("") || "<p>No reviews saved.</p>";
 }
}

document.querySelector(".admin-tabs").onclick = e => {
 if (e.target.dataset.tab) renderAdmin(e.target.dataset.tab);
};

document.getElementById("adminContent").onclick = e => {
 if (e.target.id === "addItem") {
  const name = document.getElementById("newName").value.trim();
  const price = Number(document.getElementById("newPrice").value);
  const desc = document.getElementById("newDesc").value.trim();
  if (!name || !price || !desc) return alert("Enter name, price and description.");

  menu.push({
   id:Date.now(),name,price,desc,
   cat:document.getElementById("newCat").value,
   img:document.getElementById("newImg").value ||
   "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80"
  });
  localStorage.setItem("skMenu",JSON.stringify(menu));
  renderMenu();
  renderAdmin("menu");
 }

 if (e.target.dataset.delete) {
  menu = menu.filter(x => x.id !== Number(e.target.dataset.delete));
  localStorage.setItem("skMenu",JSON.stringify(menu));
  renderMenu();
  renderAdmin("menu");
 }

 if (e.target.dataset.reviewDelete !== undefined) {
  reviews.splice(Number(e.target.dataset.reviewDelete),1);
  localStorage.setItem("skReviews",JSON.stringify(reviews));
  renderAdmin("reviews");
 }
};

document.getElementById("resetData").onclick = () => {
 if (!confirm("Reset demo menu and reviews?")) return;
 localStorage.removeItem("skMenu");
 localStorage.removeItem("skReviews");
 menu = defaultMenu;
 reviews = [];
 cart = [];
 renderMenu();
 renderCart();
 renderReviews();
 renderAdmin("overview");
};

renderCart();
