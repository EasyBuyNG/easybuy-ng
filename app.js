const currencySelect = document.querySelector("#currency-select");
const authDialog = document.querySelector("#auth-dialog");
const serviceDialog = document.querySelector("#service-dialog");
const serviceTitle = document.querySelector("#service-title");
const serviceIntro = document.querySelector("#service-intro");
const serviceProviders = document.querySelector("#service-provider-list");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

const serviceDetails = {
  data: {
    title: "Data bundles",
    intro: "Data service preview for MTN, Airtel, Glo and 9mobile.",
    providers: ["MTN", "Airtel", "Glo", "9mobile"],
  },
  airtime: {
    title: "Airtime",
    intro: "Airtime service preview for all major Nigerian networks.",
    providers: ["MTN", "Airtel", "Glo", "9mobile"],
  },
  electricity: {
    title: "Electricity",
    intro: "Prepaid and postpaid electricity service preview.",
    providers: ["Distribution companies will be listed when connected"],
  },
  tv: {
    title: "TV subscriptions",
    intro: "TV service preview for the providers planned for EasyBuy NG.",
    providers: ["DStv", "GOtv", "StarTimes"],
  },
  exam: {
    title: "Exam PINs",
    intro: "Exam PIN service preview. Provider availability is not yet confirmed.",
    providers: ["WAEC", "JAMB", "NECO"],
  },
  gift: {
    title: "Gift cards",
    intro: "Gift card service preview. Inventory and pricing are not connected.",
    providers: ["Entertainment", "Shopping", "Gaming", "Lifestyle"],
  },
};

document.querySelectorAll("[data-open-dialog]").forEach((button) => {
  button.addEventListener("click", () => {
    const dialog = document.getElementById(button.dataset.openDialog);
    if (dialog && !dialog.open) dialog.showModal();
  });
});

document.querySelectorAll("[data-close-dialog]").forEach((button) => {
  button.addEventListener("click", () => button.closest("dialog")?.close());
});

document.querySelectorAll("[data-service]").forEach((button) => {
  button.addEventListener("click", () => {
    const service = serviceDetails[button.dataset.service];
    if (!service) return;
    serviceTitle.textContent = service.title;
    serviceIntro.textContent = service.intro;
    serviceProviders.replaceChildren(...service.providers.map((provider) => {
      const item = document.createElement("span");
      item.className = "provider-chip";
      item.textContent = provider;
      return item;
    }));
    if (!serviceDialog.open) serviceDialog.showModal();
  });
});

currencySelect.addEventListener("change", () => {
  document.querySelector(".wallet-symbol").textContent = { NGN: "₦", USD: "$", GBP: "£" }[currencySelect.value];
  document.querySelector("#wallet-balance").textContent = "—";
  document.querySelector("#wallet-message").textContent = `${currencySelect.value} display selected · Rates not connected`;
});

menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
