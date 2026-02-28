const CONFIG = {
  brand: "LARI TRANÇAS",
  instagramUrl: "https://instagram.com/_trancaslari",
  whatsappNumber: "5521970756812",
  whatsappDefaultMsg: "Oi! Vim pelo site da LARI TRANÇAS e quero saber mais sobre os cursos.",
  buyMode: "whatsapp",
  checkoutLinks: {
    basico: "",
    iniciante: "",
    avancado: "",
    pro: ""
  }
};

const COURSES = {

  basico: {
    level: "Básico",
    price: "R$150",
    title: "Nagô, Divisão & Box Braids",
    desc: "Trança nagô, divisão e box braids — 100% prática, direto ao ponto.",
    includes: [
      "Trança nagô (do básico ao bem feito)",
      "Divisão e simetria na prática",
      "Box braids: pegada e padrão",
      "Acabamento e durabilidade",
      "Dicas para ganhar velocidade"
    ]
  },

  iniciante: {
    level: "Iniciante",
    price: "R$300",
    title: "Trançando do zero",
    desc: "Base completa para iniciar com segurança: divisão, pegada, acabamento e padrões essenciais.",
    includes: [
      "Fundamentos e materiais",
      "Divisões e simetria",
      "Pegada e tensão correta",
      "Acabamento e durabilidade",
      "Erros comuns e como corrigir"
    ]
  },

  avancado: {
    level: "Avançado",
    price: "R$500",
    title: "Técnicas Avançadas",
    desc: "Da velocidade sem perder a qualidade",
    includes: [
      "Padrões avançados",
      "Velocidade sem perder qualidade",
      "Acabamento premium",
      "Truques de simetria",
      "Checklist de entrega profissional"
    ]
  },

  pro: {
    level: "Profissional",
    price: "R$300",
    title: "Técnicas de Colocação",
    desc: "Técnica + organização + precificação + atendimento para elevar seu padrão e suas vendas.",
    includes: [
      "Técnica de Colocação",
      "Técnicas de Entrelace",
      "Ponto Americano",
      "Crochet braids + bônus indicação de marcas e fornecedores",
      "Rotina para consistência"
    ]
  }
};

const $ = (q, el=document) => el.querySelector(q);
const $$ = (q, el=document) => Array.from(el.querySelectorAll(q));

function buildWhatsappLink(message){
  const msg = encodeURIComponent(message);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${msg}`;
}

function setWhatsapps(){
  const links = $$("[data-whatsapp]");
  const url = buildWhatsappLink(CONFIG.whatsappDefaultMsg);
  links.forEach(a => a.setAttribute("href", url));
}

function setSocial(){
  const ig = $$('a[href="#"]');
  ig.forEach(a => {
    if (a.textContent.includes("@_trancaslari")) {
      a.setAttribute("href", CONFIG.instagramUrl);
    }
  });
}

function setYear(){
  const y = new Date().getFullYear();
  const el = $("[data-year]");
  if (el) el.textContent = y;
}

function initMobileMenu(){
  const btn = $("[data-menu-btn]");
  const menu = $("[data-mobile-menu]");
  if (!btn || !menu) return;

  const toggle = () => {
    const isOpen = menu.style.display === "block";
    menu.style.display = isOpen ? "none" : "block";
    btn.setAttribute("aria-label", isOpen ? "Abrir menu" : "Fechar menu");
  };

  btn.addEventListener("click", toggle);
  $$("a", menu).forEach(a => a.addEventListener("click", () => {
    menu.style.display = "none";
  }));
}

function initReveal(){
  const els = $$(".reveal");
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add("isVisible");
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
}

function initTopbarElevate(){
  const header = $("[data-elevate]");
  if (!header) return;
  const onScroll = () => {
    header.classList.toggle("isElevated", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();
}

function initSLine(){
  const path = $("#sPath");
  if (!path) return;

  const total = 2200;
  const onScroll = () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop;
    const scrollHeight = doc.scrollHeight - doc.clientHeight;
    const p = scrollHeight > 0 ? (scrollTop / scrollHeight) : 0;
    path.style.strokeDashoffset = String(total - (total * p));
  };

  window.addEventListener("scroll", onScroll, { passive:true });
  onScroll();
}

function initCourseModal(){
  const modal = $("[data-modal]");
  const openBtns = $$("[data-open-course]");
  if (!modal || openBtns.length === 0) return;

  const elLevel = $("[data-modal-level]");
  const elPrice = $("[data-modal-price]");
  const elTitle = $("[data-modal-title]");
  const elDesc  = $("[data-modal-desc]");
  const elList  = $("[data-modal-list]");
  const buyLink = $("[data-buy-link]");

  function open(courseKey){
    const c = COURSES[courseKey];
    if (!c) return;

    elLevel.textContent = c.level;
    elPrice.textContent = c.price;
    elTitle.textContent = c.title;
    elDesc.textContent  = c.desc;

    elList.innerHTML = "";
    c.includes.forEach(t => {
      const div = document.createElement("div");
      div.className = "item";
      div.textContent = "• " + t;
      elList.appendChild(div);
    });

    let url = "";
    if (CONFIG.buyMode === "checkout" && CONFIG.checkoutLinks[courseKey]) {
      url = CONFIG.checkoutLinks[courseKey];
    } else {
      const msg = `Oi! Vim pelo site e quero saber/comprar o curso: ${c.title} (${c.price}).`;
      url = buildWhatsappLink(msg);
    }
    buyLink.setAttribute("href", url);

    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function close(){
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  openBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const card = btn.closest("[data-course]");
      const key = card?.getAttribute("data-course");
      open(key);
    });
  });

  $$("[data-close-modal]").forEach(b => b.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initLightbox(){
  const box = $("[data-lightbox]");
  const imgEl = $("[data-lightbox-img]");
  const items = $$("[data-img]");
  if (!box || !imgEl || items.length === 0) return;

  function open(src){
    imgEl.src = src;
    box.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function close(){
    box.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    imgEl.src = "";
  }

  items.forEach(btn => btn.addEventListener("click", () => open(btn.dataset.img)));
  $$("[data-close-lightbox]").forEach(b => b.addEventListener("click", close));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}

function initMagnetButtons(){
  const btns = $$(".magnet");
  btns.forEach(btn => {
    btn.addEventListener("mousemove", (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width/2);
      const y = e.clientY - (r.top + r.height/2);
      btn.style.transform = `translate(${x*0.06}px, ${y*0.08}px)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

(function init(){
  setWhatsapps();
  setSocial();
  setYear();

  initMobileMenu();
  initReveal();
  initTopbarElevate();
  initSLine();
  initCourseModal();
  initLightbox();
  initMagnetButtons();
})();
