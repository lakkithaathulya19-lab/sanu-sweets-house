// IMPORTANT: Replace the placeholder below with your WhatsApp Business number.
 // Use country code 94 and omit the leading 0. Example format: 94771234567
const WHATSAPP_NUMBER = "94724789701";

const products = [
  {id:1,name:"Kaju Toffee",price:750,category:"traditional",description:"A rich, nutty homemade favourite.",image:"kaju-toffee.jpg.jpeg"},

  {id:2,name:"Pol Toffee",price:750,category:"traditional",description:"A traditional coconut sweet treat.",image:"pol-toffee.jpg.jpeg"},

  {id:3,name:"Sawbar",price:700,category:"traditional",description:"A delicious Sri Lankan sweet."},

  {id:4,name:"Thala Bola",price:750,category:"traditional",description:"A classic treat for sweet moments.",image:"thala-bola.jpg.jpeg"},

  {id:5,name:"Koil Murukku",price:800,category:"treats",description:"A crunchy traditional snack.",image:"koil-murukku-bottle.jpeg"},

  {id:6,name:"Kiri Aluwa",price:1000,category:"traditional",description:"A soft and delicious milk sweet.",image:"kiri-aluwa.jpg.jpeg"},

  {id:7,name:"Kiri Aluwa (Added Colours)",price:1000,category:"traditional",description:"Colourful milk aluwa for celebrations.",image:"kiri-aluwa-colours.jpg.jpeg"},

  {id:8,name:"Gnanakatha",price:700,category:"treats",description:"A sweet teatime favourite.",image:"gnanakatha-bottle.jpeg"},

  {id:9,name:"Kiri Toffee",price:750,category:"traditional",description:"Creamy homemade milk toffee.",image:"milk-toffee-bottle.jpeg"},

  {id:10,name:"Dates Toffee",price:1000,category:"traditional",description:"A lovely date-filled sweet treat.",image:"dates-toffee-bottle.jpeg"},

  {id:11,name:"Milk Fondant Bottle",price:1200,category:"treats",description:"A bottle of sweet milk fondant.",image:"milk-fondant-tub.jpeg"},

  {id:12,name:"Thala Karali",price:1000,category:"traditional",description:"A traditional crunchy sweet."},

  {id:13,name:"Mihiri Jujubus",price:750,category:"treats",description:"A colourful, chewy favourite.",image:"mihiri-jujubus-bottle.jpeg"},

  {id:14,name:"Jumbo Marshmallow",price:1000,category:"treats",description:"Soft, fluffy marshmallow treats.",image:"marshmallow-bottle.jpeg"},

  {id:15,name:"Lollipops",price:1000,category:"treats",description:"A fun little burst of sweetness.",image:"lollipops-bottle.jpeg"},

  {id:16,name:"Viskiringha (1 packet)",price:130,category:"treats",description:"One packet."},

  {id:17,name:"Hacks Original Packet",price:750,category:"treats",description:"Original packet."},

  {id:18,name:"Mixture Bites (1kg)",price:1500,category:"treats",description:"One kilogram pack."},

  {id:19,name:"Milk Jaggery (1 packet)",price:125,category:"traditional",description:"One packet."},

  {id:20,name:"Thala Karali (1 packet)",price:200,category:"traditional",description:"One packet."}
];

const cart = {};
const money = n => "Rs. " + n.toLocaleString("en-LK");
const grid = document.getElementById("productGrid");

function renderProducts(filter = "all") {
  grid.innerHTML = products
    .filter(p => filter === "all" || p.category === filter)
    .map(p => `
      <article class="product-card">
        <div class="product-visual">
          ${p.image
            ? `<img src="${p.image}" alt="${p.name}" loading="lazy">`
            : `<div class="no-image">Photo coming soon</div>`
          }
        </div>

        <div class="product-info">
          <h3>${p.name}</h3>
          <p>${p.description}</p>
          <div class="product-bottom">
            <span class="price">${money(p.price)}</span>
            <button class="add-button" data-add="${p.id}">ADD +</button>
          </div>
        </div>
      </article>
    `).join("");
}

function renderCart(){
  const entries=Object.values(cart);
  document.getElementById("cartCount").textContent=entries.reduce((s,x)=>s+x.qty,0);
  document.getElementById("cartTotal").textContent=money(entries.reduce((s,x)=>s+x.price*x.qty,0));
  document.getElementById("cartItems").innerHTML=entries.length?entries.map(x=>`
    <div class="cart-line"><div><strong>${x.name}</strong><small>${money(x.price)} each</small></div>
    <div class="qty-controls"><button data-qty="${x.id}" data-change="-1">−</button><span>${x.qty}</span><button data-qty="${x.id}" data-change="1">+</button></div></div>`).join(""):'<p class="empty-cart">Your bag is waiting for something sweet.</p>';
}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("overlay").classList.add("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","false")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("overlay").classList.remove("show");document.getElementById("cartDrawer").setAttribute("aria-hidden","true")}
function openWhatsApp(message){
  if(WHATSAPP_NUMBER.includes("X")){alert("The website is ready for testing. Add your WhatsApp Business number in script.js before accepting real orders.");return;}
  window.open("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message),"_blank","noopener");
}
grid.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const p=products.find(x=>x.id===Number(b.dataset.add));if(!cart[p.id])cart[p.id]={...p,qty:0};cart[p.id].qty++;renderCart();b.textContent="ADDED ✓";setTimeout(()=>b.textContent="ADD +",900)});
document.getElementById("cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-qty]");if(!b)return;const id=Number(b.dataset.qty);cart[id].qty+=Number(b.dataset.change);if(cart[id].qty<=0)delete cart[id];renderCart()});
document.getElementById("openCart").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
document.getElementById("overlay").addEventListener("click",closeCart);
document.getElementById("checkoutButton").addEventListener("click",()=>{if(!Object.keys(cart).length){alert("Please add at least one product to your bag.");return;}closeCart();document.getElementById("checkoutModal").classList.add("show");document.getElementById("checkoutModal").setAttribute("aria-hidden","false")});
document.getElementById("closeCheckout").addEventListener("click",()=>{document.getElementById("checkoutModal").classList.remove("show")});
const paymentMethod = document.getElementById("paymentMethod");
const bankDetails = document.getElementById("bankDetails");
function updatePaymentInstructions(){
  const isBankTransfer = paymentMethod.value === "Bank Transfer";
  bankDetails.hidden = !isBankTransfer;
  document.getElementById("paymentHint").textContent = isBankTransfer
    ? "Transfer the order amount to the account above, then send your order through WhatsApp and attach the payment slip in that chat."
    : "Cash on Delivery availability and delivery charges will be confirmed through WhatsApp.";
}
paymentMethod.addEventListener("change", updatePaymentInstructions);
updatePaymentInstructions();
document.getElementById("copyAccount").addEventListener("click", async () => {
  const account = document.getElementById("accountNumber").textContent.trim();
  try {
    await navigator.clipboard.writeText(account);
    document.getElementById("copyAccount").textContent = "Copied ✓";
  } catch {
    alert("Account number: " + account);
  }
});
document.getElementById("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const items=Object.values(cart);
  const total=items.reduce((s,x)=>s+x.price*x.qty,0);
  const lines=items.map(x=>`- ${x.name} x ${x.qty} = ${money(x.price*x.qty)}`).join("\n");
  const selectedPayment = document.getElementById("paymentMethod").value;
  const paymentNote = selectedPayment === "Bank Transfer"
    ? "I will attach my bank transfer slip in this WhatsApp chat. Please verify the payment and confirm my order."
    : "Please confirm Cash on Delivery availability and delivery charges.";
  const message=`Hello SANU SWEETS HOUSE! I would like to place an order:\n\n${lines}\n\nSubtotal: ${money(total)}\n\nName: ${document.getElementById("customerName").value}\nPhone: ${document.getElementById("customerPhone").value}\nDelivery address: ${document.getElementById("customerAddress").value}\nPayment method: ${selectedPayment}\n\n${paymentNote}\n\nThank you!`;
  openWhatsApp(message);
});
document.getElementById("contactWhatsApp").addEventListener("click",e=>{e.preventDefault();openWhatsApp("Hello SANU SWEETS HOUSE! I would like to make an enquiry.")});
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderProducts(b.dataset.filter)});
document.getElementById("year").textContent=new Date().getFullYear();
renderProducts();renderCart();
