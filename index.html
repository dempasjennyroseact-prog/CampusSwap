
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CampusSwap - Student Supply Exchange</title>
<style>
*{box-sizing:border-box}
body{margin:0;font-family:Arial,sans-serif;background:#f4f7fb;color:#25344a}
.sidebar{position:fixed;top:0;left:0;width:245px;height:100vh;background:#183b35;color:white;padding:24px 15px}
.brand{font-size:23px;font-weight:bold;margin:8px 8px 35px}
.brand span{color:#73dfb1}
.nav{display:block;width:100%;padding:14px;border:0;background:none;color:#d8e9e3;text-align:left;border-radius:8px;margin:7px 0;cursor:pointer;font-size:15px}
.nav:hover,.nav.active{background:#2d6254;color:white}
.main{margin-left:245px;padding:30px}
.top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:25px}
.top h1{margin:0;font-size:27px}
.muted{color:#8291a2;font-size:13px;margin-top:7px}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:22px}
.stat,.panel{background:white;border-radius:12px;padding:22px;box-shadow:0 3px 15px #1b365010}
.stat p{color:#8291a3;margin:0 0 12px}
.stat h2{margin:0;font-size:29px;color:#205344}
button{cursor:pointer}
.primary{background:#208467;color:white;border:0;padding:11px 17px;border-radius:7px;font-weight:bold}
.primary:hover{background:#17664f}
.danger{background:#ffe9e9;color:#bd3c3c;border:0;padding:8px 10px;border-radius:6px}
.edit{background:#e5f3ff;color:#17649c;border:0;padding:8px 10px;border-radius:6px}
.secondary{background:#e5f4ed;color:#176b4e;border:0;padding:8px 10px;border-radius:6px}
input,select,textarea{padding:11px;border:1px solid #dce3eb;border-radius:7px;width:100%;font-size:14px;margin:6px 0 14px;font-family:inherit}
textarea{resize:vertical;min-height:70px}
label{font-size:13px;font-weight:bold;color:#526174}
.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.modal{display:none;position:fixed;inset:0;background:#0008;z-index:5;align-items:center;justify-content:center;padding:15px}
.modal-box{background:white;padding:25px;border-radius:13px;width:100%;max-width:540px;max-height:90vh;overflow:auto}
.modal-box h2{margin-top:0}
.actions{display:flex;gap:6px;flex-wrap:wrap}
.section{display:none}
.section.active{display:block}
.empty{text-align:center;padding:35px;color:#8290a3}
.tag{display:inline-block;padding:6px 9px;border-radius:20px;font-size:12px;background:#e7f4ee;color:#21714e}
.tag.Reserved{background:#fff2d9;color:#9b6900}
.tag.Sold,.tag.Exchanged{background:#e8edf5;color:#526174}
.tag.Free{background:#e4f4e9;color:#23764c}
.search-row{display:flex;gap:10px;flex-wrap:wrap}
.search-row input{flex:1;min-width:180px}
.search-row select{width:190px}
.cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}
.item-card{background:white;border-radius:12px;overflow:hidden;box-shadow:0 3px 15px #1b365010}
.item-picture{height:150px;background:#e9f4ef;display:flex;align-items:center;justify-content:center;font-size:55px}
.item-info{padding:17px}
.item-info h3{margin:0 0 8px}
.item-info p{font-size:13px;color:#8190a0;line-height:1.5}
.item-price{font-size:21px;color:#1b7354;font-weight:bold;margin:12px 0}
.item-footer{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
.small{font-size:12px;color:#8491a0}
@media(max-width:1050px){.cards{grid-template-columns:repeat(2,1fr)}}
@media(max-width:850px){
.sidebar{position:relative;width:100%;height:auto;padding:12px;display:flex;flex-wrap:wrap;gap:4px}
.brand{width:100%;margin:0 0 8px}
.nav{width:auto;padding:10px;font-size:13px}
.main{margin-left:0;padding:17px}
.stats{grid-template-columns:1fr 1fr}
}
@media(max-width:500px){.cards{grid-template-columns:1fr}.form-grid{grid-template-columns:1fr}}
</style>
</head>
<body>

<aside class="sidebar">
<div class="brand">♻ Campus<span>Swap</span></div>
<button class="nav active" data-page="dashboard">▦ Dashboard</button>
<button class="nav" data-page="browse">⌕ Browse Items</button>
<button class="nav" data-page="myitems">▣ My Listings</button>
<button class="nav" data-page="exchanges">⇄ Exchanges</button>
<button class="nav" data-page="about">ⓘ About</button>
</aside>

<main class="main">
<header class="top">
<div>
<h1 id="pageTitle">Dashboard</h1>
<p class="muted">Student School Supply Exchange Platform</p>
</div>
<div id="today"></div>
</header>

<section id="dashboard" class="section active">
<div class="stats">
<div class="stat"><p>Total Listings</p><h2 id="totalItems">0</h2></div>
<div class="stat"><p>Available Items</p><h2 id="availableItems">0</h2></div>
<div class="stat"><p>Reserved Items</p><h2 id="reservedItems">0</h2></div>
<div class="stat"><p>Completed Exchanges</p><h2 id="completedItems">0</h2></div>
</div>
<div class="panel">
<div class="top">
<div><h3>Welcome to CampusSwap!</h3>
<p class="muted">Buy, sell, give away, or exchange school supplies with fellow students.</p></div>
<button class="primary" onclick="openForm()">+ Post an Item</button>
</div>
</div>
<div class="panel">
<h3>Latest Listings</h3>
<div class="cards" id="latestItems"></div>
</div>
</section>

<section id="browse" class="section">
<div class="panel">
<h3>Browse School Supplies</h3>
<div class="search-row">
<input id="searchInput" placeholder="Search items..." oninput="renderBrowse()">
<select id="categoryFilter" onchange="renderBrowse()">
<option value="">All Categories</option>
<option>Books</option><option>Notebooks</option><option>Uniforms</option>
<option>Calculators</option><option>Stationery</option><option>School Bags</option><option>Others</option>
</select>
<select id="statusFilter" onchange="renderBrowse()">
<option value="">All Statuses</option><option>Available</option><option>Reserved</option>
<option>Sold</option><option>Exchanged</option>
</select>
</div>
</div>
<div class="cards" id="browseItems"></div>
</section>

<section id="myitems" class="section">
<div class="panel">
<div class="top">
<div><h3>My Listings</h3><p class="muted">Manage items you have posted</p></div>
<button class="primary" onclick="openForm()">+ Post an Item</button>
</div>
<input id="mySearch" placeholder="Search your listings..." oninput="renderMyItems()">
<div class="cards" id="myItemCards"></div>
</div>
</section>

<section id="exchanges" class="section">
<div class="panel">
<h3>Exchange Management</h3>
<p class="muted">Review the current status of all listed items.</p>
<div style="overflow-x:auto">
<table style="width:100%;border-collapse:collapse;min-width:600px">
<thead><tr><th>Item</th><th>Seller</th><th>Type</th><th>Price</th><th>Status</th><th>Action</th></tr></thead>
<tbody id="exchangeRows"></tbody>
</table>
</div>
</div>
</section>

<section id="about" class="section">
<div class="panel">
<h2>About CampusSwap</h2>
<p>CampusSwap is a web-based student school supply exchange platform designed to help students find affordable school supplies and reuse items within their campus community.</p>
<h3>Our Objectives</h3>
<ul>
<li>Promote affordable access to school supplies.</li>
<li>Encourage reuse and recycling of educational materials.</li>
<li>Connect students who want to buy, sell, or exchange items.</li>
<li>Reduce unnecessary waste in the school community.</li>
</ul>
<h3>How to use CampusSwap</h3>
<ol>
<li>Browse the available school supplies.</li>
<li>Post an item with its details and price.</li>
<li>Update the listing status when it is reserved, sold, or exchanged.</li>
</ol>
</div>
</section>
</main>

<div class="modal" id="modal">
<div class="modal-box">
<h2 id="formTitle">Post an Item</h2>
<form id="itemForm">
<div class="form-grid">
<div><label>Item Name</label><input name="name" required placeholder="Example: Mathematics Book"></div>
<div><label>Category</label>
<select name="category" required>
<option value="">Select category</option>
<option>Books</option><option>Notebooks</option><option>Uniforms</option>
<option>Calculators</option><option>Stationery</option><option>School Bags</option><option>Others</option>
</select></div>
<div><label>Listing Type</label>
<select name="type" required>
<option>For Sale</option><option>For Exchange</option><option>Free</option>
</select></div>
<div><label>Price (PHP)</label><input name="price" type="number" min="0" value="0" required></div>
<div><label>Condition</label>
<select name="condition" required>
<option>New</option><option>Like New</option><option>Good</option><option>Fair</option>
</select></div>
<div><label>Seller Display Name</label><input name="seller" required placeholder="Example: Student A"></div>
<div style="grid-column:1/-1"><label>Item Description</label><textarea name="description" required placeholder="Describe the item..."></textarea></div>
<div style="grid-column:1/-1"><label>Item Emoji</label>
<select name="emoji"><option>📚</option><option>📓</option><option>🎒</option><option>🧮</option><option>✏️</option><option>👕</option><option>📐</option><option>📦</option></select></div>
</div>
<div class="actions">
<button class="primary" type="submit">Save Listing</button>
<button class="danger" type="button" onclick="closeForm()">Cancel</button>
</div>
</form>
</div>
</div>

<script>
const load=()=>JSON.parse(localStorage.getItem("campus_items")||"[]");
const save=data=>localStorage.setItem("campus_items",JSON.stringify(data));
let items=load(),editingId=null;
const makeId=()=>Date.now().toString()+Math.random().toString(16).slice(2,6);
const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
document.getElementById("today").textContent=new Date().toLocaleDateString();

document.querySelectorAll(".nav").forEach(btn=>{
btn.onclick=()=>{
document.querySelectorAll(".nav").forEach(b=>b.classList.remove("active"));
document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));
btn.classList.add("active");
document.getElementById(btn.dataset.page).classList.add("active");
document.getElementById("pageTitle").textContent=btn.textContent.trim();
refresh();
};
});

function openForm(id=null){
editingId=id;
const form=document.getElementById("itemForm");
form.reset();
document.getElementById("formTitle").textContent=id?"Edit Listing":"Post an Item";
if(id){
const item=items.find(x=>x.id===id);
if(!item)return;
Object.keys(item).forEach(key=>{
if(form.elements[key])form.elements[key].value=item[key];
});
}
document.getElementById("modal").style.display="flex";
}
function closeForm(){document.getElementById("modal").style.display="none";}

document.getElementById("itemForm").onsubmit=e=>{
e.preventDefault();
const data=Object.fromEntries(new FormData(e.target).entries());
if(data.type==="Free")data.price="0";
const price=Number(data.price);
if(!Number.isFinite(price)||price<0){alert("Please enter a valid price.");return;}
if(editingId){
const i=items.findIndex(x=>x.id===editingId);
items[i]={...items[i],...data};
}else{
items.unshift({id:makeId(),...data,status:"Available",created:new Date().toISOString()});
}
save(items);closeForm();refresh();
};

function removeItem(id){
if(!confirm("Delete this listing?"))return;
items=items.filter(x=>x.id!==id);
save(items);refresh();
}
function changeStatus(id,status){
const item=items.find(x=>x.id===id);
if(!item)return;
item.status=status;save(items);refresh();
}
function priceText(item){
return item.type==="Free"?"FREE":item.type==="For Exchange"?"Exchange offer": "₱"+Number(item.price).toLocaleString("en-PH");
}
function card(item,owner=false){
return `<article class="item-card">
<div class="item-picture">${safe(item.emoji||"📦")}</div>
<div class="item-info">
<span class="tag ${safe(item.status)}">${safe(item.status)}</span>
<h3>${safe(item.name)}</h3>
<div class="small">${safe(item.category)} · ${safe(item.condition)}</div>
<div class="item-price">${priceText(item)}</div>
<p>${safe(item.description)}</p>
<div class="item-footer"><span class="small">Posted by ${safe(item.seller)}</span>
${owner?`<div class="actions">
<button class="edit" onclick="openForm('${item.id}')">Edit</button>
<button class="danger" onclick="removeItem('${item.id}')">Delete</button>
</div>`:`<button class="secondary" onclick="alert('Demo platform: Contact and exchange arrangements should be made through a trusted, school-approved channel.')">View Interest</button>`}
</div>
</div></article>`;
}
function renderBrowse(){
const q=(document.getElementById("searchInput").value||"").toLowerCase();
const cat=document.getElementById("categoryFilter").value;
const status=document.getElementById("statusFilter").value;
const results=items.filter(i=>(i.name+" "+i.description+" "+i.category).toLowerCase().includes(q)&&(!cat||i.category===cat)&&(!status||i.status===status));
document.getElementById("browseItems").innerHTML=results.map(i=>card(i)).join("")||'<div class="panel empty">No matching items found.</div>';
}
function renderMyItems(){
const q=(document.getElementById("mySearch").value||"").toLowerCase();
const results=items.filter(i=>i.name.toLowerCase().includes(q));
document.getElementById("myItemCards").innerHTML=results.map(i=>card(i,true)).join("")||'<div class="empty">No listings found. Post your first item!</div>';
}
function renderExchanges(){
document.getElementById("exchangeRows").innerHTML=items.map(i=>`
<tr>
<td>${safe(i.name)}</td><td>${safe(i.seller)}</td><td>${safe(i.type)}</td>
<td>${priceText(i)}</td><td><span class="tag ${safe(i.status)}">${safe(i.status)}</span></td>
<td><select onchange="changeStatus('${i.id}',this.value)">
${["Available","Reserved","Sold","Exchanged"].map(s=>`<option ${i.status===s?"selected":""}>${s}</option>`).join("")}
</select></td>
</tr>`).join("")||'<tr><td colspan="6" class="empty">No listings available.</td></tr>';
}
function refresh(){
items=load();
const count=s=>items.filter(i=>i.status===s).length;
document.getElementById("totalItems").textContent=items.length;
document.getElementById("availableItems").textContent=count("Available");
document.getElementById("reservedItems").textContent=count("Reserved");
document.getElementById("completedItems").textContent=count("Sold")+count("Exchanged");
document.getElementById("latestItems").innerHTML=items.slice(0,3).map(i=>card(i)).join("")||'<div class="empty">No listings yet. Post an item to get started!</div>';
renderBrowse();renderMyItems();renderExchanges();
}
refresh();
</script>
</body>
</html>

