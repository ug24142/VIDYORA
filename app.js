const cfg = window.VIDYORA_CONFIG || {whatsappNumber:"",books:[]};
let language = "en";
let activeCategory = "All";
const $ = (s) => document.querySelector(s);
const categories = ["All", ...new Set(cfg.books.map(b=>b.category))];
function safeText(value){return String(value ?? "").replace(/[&<>"']/g, c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function t(en,te){return language==="te" ? (te || en) : en;}
function renderFilters(){
  $("#filters").innerHTML = categories.map(c=>`<button class="filter-btn ${activeCategory===c?"active":""}" data-category="${safeText(c)}">${safeText(c==="All" ? t("All","అన్నీ") : (language==="te" ? (cfg.books.find(b=>b.category===c)?.teCategory || c) : c))}</button>`).join("");
  document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{activeCategory=btn.dataset.category;renderFilters();renderBooks();}));
}
function orderLink(book){
  const number = (cfg.whatsappNumber || "").replace(/\D/g,"");
  const title = language==="te" ? (book.teTitle || book.title) : book.title;
  const msg = `Hello VIDYORA, I want to order: ${book.title} (₹${book.price}). Please share payment instructions.`;
  return number && !number.includes("XXXXXXXXXX") ? `https://wa.me/${number}?text=${encodeURIComponent(msg)}` : `https://wa.me/?text=${encodeURIComponent(msg+" Please configure the WhatsApp number on the website.")}`;
}
function renderBooks(){
  const q=$("#searchInput").value.trim().toLowerCase();
  const filtered=cfg.books.filter(b=>(activeCategory==="All"||b.category===activeCategory) && [b.title,b.teTitle,b.category,b.teCategory,b.description].join(" ").toLowerCase().includes(q));
  $("#bookGrid").innerHTML=filtered.map(b=>`<article class="book-card"><div class="cover" style="background:linear-gradient(145deg,${safeText(b.color)},#241a3b)"><div>${safeText(t(b.cover.replace("\\n"," "),b.cover.replace("\\n"," ")))}<small>VIDYORA DIGITAL EDITION</small></div></div><div class="card-body"><span class="category">${safeText(language==="te"?(b.teCategory||b.category):b.category)}</span><h3>${safeText(language==="te"?(b.teTitle||b.title):b.title)}</h3><p>${safeText(language==="te"?(b.teDescription||b.description):b.description)}</p><div class="card-bottom"><span class="price">₹${Number(b.price).toFixed(0)}</span><a class="buy-btn" href="${orderLink(b)}" target="_blank" rel="noopener">${t("Buy on WhatsApp","WhatsAppలో కొనండి")} ↗</a></div></div></article>`).join("");
  $("#emptyState").classList.toggle("hidden",filtered.length!==0);
}
function applyLanguage(){
  document.querySelectorAll("[data-en]").forEach(el=>el.innerHTML=language==="te"?el.dataset.te:el.dataset.en);
  $("#langToggle").textContent=language==="te"?"English":"తెలుగు";
  $("#searchInput").placeholder=t("Search e-books...","ఈ-బుక్స్ వెతకండి...");
  renderFilters();renderBooks();
}
$("#langToggle").addEventListener("click",()=>{language=language==="en"?"te":"en";applyLanguage();});
$("#searchInput").addEventListener("input",renderBooks);
const contactNumber=(cfg.whatsappNumber||"").replace(/\D/g,"");
$("#contactWhatsApp").href=contactNumber&&!contactNumber.includes("XXXXXXXXXX")?`https://wa.me/${contactNumber}?text=${encodeURIComponent(cfg.contactMessage||"Hello VIDYORA")}`:`https://wa.me/?text=${encodeURIComponent(cfg.contactMessage||"Hello VIDYORA")}`;
$("#year").textContent=new Date().getFullYear();
renderFilters();renderBooks();