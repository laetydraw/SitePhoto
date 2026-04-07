document.addEventListener("DOMContentLoaded", () => {
  initBurgerMenu();
  initYear();
  initHeroSlider();
  initLanguageSwitch();
  initPhotoModal();
  initOrderForm();
  disableRightClickOnImages();
});

function initBurgerMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("mainNav");

  if (!burger || !nav) return;

  burger.addEventListener("click", () => {
    nav.classList.toggle("open");
  });
}

function initYear() {
  const yearEls = document.querySelectorAll("#year");
  yearEls.forEach(el => el.textContent = new Date().getFullYear());
}

function initHeroSlider() {
  const slides = document.querySelectorAll(".hero-slide");
  if (!slides.length) return;

  let current = 0;

  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 5000);
}

const translations = {
  fr: {
    nav_home: "Accueil",
    nav_collections: "Collections",
    nav_services: "Prestations",
    nav_about: "À propos",
    nav_contact: "Contact",
    hero_kicker: "Photographie d’art",
    hero_title: "Un regard sensible sur la nature et les instants simples.",
    hero_text: "Découvrez les collections de Piclineart, commandez un tirage photo ou imaginez une prestation sur mesure.",
    hero_btn_discover: "Découvrir les collections",
    hero_btn_services: "Voir les prestations",
    intro_label: "L’univers Piclineart",
    intro_title: "Une photographie épurée, naturelle et sincère.",
    intro_text_1: "Depuis 3 ans, Piclineart capture des scènes simples et lumineuses, entre nature, mer, montagne et détails du quotidien.",
    intro_text_2: "Chaque image est pensée comme un instant à contempler, à exposer, ou à offrir sous forme de tirage.",
    collections_label: "Collections",
    collections_title: "Des séries courtes, pensées comme des fragments d’univers.",
    collections_link: "Voir toute la galerie",
    col_animals: "Animaux",
    col_animals_text: "Regards, textures, liberté et présence animale.",
    col_sea: "Mer",
    col_sea_text: "Lignes, lumière, souffle et horizon.",
    col_mountain: "Montagne",
    col_mountain_text: "Relief, silence, grandeur et matière.",
    col_sunset: "Couchers de soleil",
    col_sunset_text: "Couleurs chaudes, atmosphères douces et instants suspendus.",
    print_label: "Tirages & fichiers HD",
    print_title: "Commandez une image qui vous parle.",
    print_text: "Tirages papier, posters, encadrements ou fichier numérique HD : choisissez le format qui vous correspond.",
    print_btn: "Commander un tirage",
    services_label: "Prestations",
    services_title: "Des séances photo naturelles, sensibles et sur mesure.",
    services_text: "Portrait, couple, famille, animalier, shooting urbain ou événement : chaque prestation est pensée avec simplicité et soin.",
    services_btn: "Découvrir les prestations",
    insta_title: "Suivre l’univers de Piclineart",
    insta_text: "Retrouvez les dernières images, les ambiances et les nouveautés sur Instagram.",
    footer_text: "Photographie d’art, tirages et prestations photo.",
    footer_nav: "Navigation",
    footer_contact: "Contact",
    footer_legal: "Mentions légales",
    footer_rights: "Tous droits réservés.",
    gallery_label: "Galerie",
    gallery_title: "Collections photographiques",
    gallery_text: "Explorez les thèmes principaux de l’univers Piclineart et commandez le tirage qui vous touche.",
    price_from: "À partir de",
    view_and_order: "Voir & commander",
    order_this_print: "Commander ce tirage",
    order_label: "Commande",
    order_title: "Commander un tirage",
    order_text: "Remplissez ce formulaire. La demande sera transmise, puis vous serez recontacté rapidement.",
    form_name: "Nom complet",
    form_email: "Email",
    form_country: "Pays",
    form_photo: "Nom de la photo",
    form_product: "Type de produit",
    form_format: "Format",
    form_frame: "Encadrement",
    form_usage: "Usage",
    form_message: "Message complémentaire",
    estimated_price: "Prix indicatif",
    form_submit: "Envoyer la demande",
    popup_title: "Demande envoyée",
    popup_text: "Merci. Votre demande a bien été transmise. Vous serez recontacté prochainement.",
    popup_close: "Fermer",
    services_page_label: "Prestations photo",
services_page_title: "Des séances naturelles, sensibles et élégantes.",
services_page_text: "Piclineart propose des prestations photo pensées avec simplicité, douceur et attention au détail.",

service_portrait_title: "Portrait",
service_portrait_text: "Une séance simple et authentique pour capturer une présence, un regard, une énergie.",
service_portrait_price: "À partir de 90 €",

service_couple_title: "Couple",
service_couple_text: "Des images naturelles et sincères pour raconter un lien, sans artifice.",
service_couple_price: "À partir de 140 €",

service_family_title: "Famille",
service_family_text: "Une séance vivante et douce pour garder des souvenirs vrais et lumineux.",
service_family_price: "À partir de 160 €",

service_animal_title: "Animalier",
service_animal_text: "Une approche attentive pour photographier l’animal avec naturel et sensibilité.",
service_animal_price: "À partir de 90 €",

service_urban_title: "Shooting urbain",
service_urban_text: "Une ambiance plus cinématographique dans la ville, entre lumière, lignes et mouvement.",
service_urban_price: "À partir de 110 €",

service_event_title: "Événement",
service_event_text: "Pour capter une atmosphère, des échanges et des instants forts avec discrétion.",
service_event_price: "Sur devis",

services_process_label: "Approche",
services_process_title: "Une expérience simple, fluide et humaine.",
services_process_text_1: "Chaque demande commence par un échange pour comprendre l’univers, le lieu, l’envie et le rendu recherché.",
services_process_text_2: "L’objectif n’est pas de figer, mais de créer des images justes, naturelles et durables.",

service_form_label: "Demande",
service_form_title: "Demander une prestation photo",
service_form_text: "Remplissez ce formulaire pour être recontacté et échanger sur votre projet.",
service_form_type: "Type de prestation",
service_form_location: "Lieu souhaité",
service_form_date: "Date souhaitée",
service_form_budget: "Budget indicatif",
service_form_submit: "Envoyer la demande",
service_popup_text: "Merci. Votre demande de prestation a bien été transmise. Vous serez recontacté prochainement.",

about_label: "À propos",
about_title: "Un univers simple, sensible et naturel.",
about_intro: "Piclineart développe depuis 3 ans une approche photographique guidée par la lumière, la simplicité et l’émotion discrète.",

about_story_label: "Démarche",
about_story_title: "Photographier sans excès, pour laisser place à l’essentiel.",
about_story_text_1: "Passionnée de photographie, Piclineart cherche à transmettre la beauté simple de scènes naturelles, de lumières douces et d’instants sincères.",
about_story_text_2: "Entre nature, mer, montagne, animalier et parfois portrait, chaque cliché est pensé comme une image à contempler longtemps.",
about_story_text_3: "Sans rechercher l’effet pour l’effet, l’approche privilégie une esthétique épurée, cinématographique et sensible.",

about_values_label: "Vision",
about_values_title: "Des images qui respirent.",
about_values_text_1: "Le regard Piclineart se construit autour de textures, de contrastes doux, de silences visuels et d’équilibres simples.",
about_values_text_2: "L’idée n’est pas seulement de montrer, mais de suggérer une atmosphère, une sensation, un souvenir.",

about_point_1: "Photographie d’art et tirages",
about_point_2: "Prestations photo sur demande",
about_point_3: "Livraison France et Europe",
about_point_4: "Commandes via contact direct",

contact_label: "Contact",
contact_title: "Entrer en contact avec Piclineart",
contact_text: "Pour une commande, une question ou une prestation photo, vous pouvez écrire directement ou suivre l’univers sur Instagram.",

legal_label: "Informations",
legal_title: "Mentions légales & conditions",
legal_intro: "Cette page regroupe les informations essentielles concernant l’édition du site, les commandes, la livraison et les droits d’auteur.",

legal_editor_title: "1. Éditeur du site",
legal_editor_text: "Site édité sous le nom Piclineart. Pour toute demande, vous pouvez écrire à : piclineart@proton.me",

legal_hosting_title: "2. Hébergement",
legal_hosting_text: "Site hébergé via GitHub Pages. Le nom de domaine définitif pourra être ajouté ultérieurement.",

legal_orders_title: "3. Commandes",
legal_orders_text_1: "Les demandes de commande de tirages ou de fichiers numériques sont effectuées via le formulaire du site. L’envoi d’une demande ne vaut pas validation automatique définitive.",
legal_orders_text_2: "Chaque demande fait ensuite l’objet d’un échange par email afin de confirmer les détails, les options choisies, les délais et le montant final.",

legal_prices_title: "4. Prix",
legal_prices_text: "Les prix affichés sur le site sont donnés à titre indicatif et peuvent évoluer selon le support, le format, le type d’encadrement, l’usage demandé ou les conditions d’impression et d’expédition.",

legal_delivery_title: "5. Livraison",
legal_delivery_text: "Les livraisons sont proposées en France et en Europe. Les délais et frais éventuels sont précisés au moment de la confirmation de commande.",

legal_returns_title: "6. Retours et annulations",
legal_returns_text: "Les conditions de retour, d’annulation ou de remboursement dépendent de la nature du produit commandé. Les tirages réalisés sur demande ou personnalisés peuvent ne pas être remboursables sauf problème constaté à la réception.",

legal_copyright_title: "7. Droits d’auteur",
legal_copyright_text_1: "L’ensemble des photographies, textes et éléments visuels présents sur ce site sont protégés par le droit d’auteur.",
legal_copyright_text_2: "Toute reproduction, utilisation, diffusion, modification ou exploitation sans autorisation préalable écrite est interdite.",

legal_hd_title: "8. Fichiers numériques",
legal_hd_text: "Les fichiers HD sont fournis selon l’usage convenu lors de la commande. Toute utilisation professionnelle, commerciale ou promotionnelle doit être expressément autorisée.",

legal_data_title: "9. Données de contact",
legal_data_text: "Les informations transmises via les formulaires servent uniquement à répondre aux demandes de commande ou de prestation. Elles ne sont pas revendues à des tiers.",
service_form_date_placeholder: "JJ/MM/AAAA ou période souhaitée",
service_form_budget_placeholder: "Ex : 100 € - 150 €",  
},
  en: {
    nav_home: "Home",
    nav_collections: "Collections",
    nav_services: "Services",
    nav_about: "About",
    nav_contact: "Contact",
    hero_kicker: "Fine art photography",
    hero_title: "A sensitive eye on nature and simple moments.",
    hero_text: "Discover Piclineart collections, order a photo print or imagine a custom photography session.",
    hero_btn_discover: "Discover the collections",
    hero_btn_services: "View services",
    intro_label: "The Piclineart world",
    intro_title: "A refined, natural and sincere photography style.",
    intro_text_1: "For the past 3 years, Piclineart has captured simple and luminous scenes, between nature, sea, mountains and everyday details.",
    intro_text_2: "Each image is designed as a moment to contemplate, display, or offer as a print.",
    collections_label: "Collections",
    collections_title: "Short series imagined as fragments of atmosphere.",
    collections_link: "View the full gallery",
    col_animals: "Animals",
    col_animals_text: "Looks, textures, freedom and animal presence.",
    col_sea: "Sea",
    col_sea_text: "Lines, light, breath and horizon.",
    col_mountain: "Mountain",
    col_mountain_text: "Relief, silence, scale and texture.",
    col_sunset: "Sunsets",
    col_sunset_text: "Warm colors, soft atmospheres and suspended moments.",
    print_label: "Prints & HD files",
    print_title: "Order an image that speaks to you.",
    print_text: "Paper prints, posters, framed prints or HD digital files: choose the format that suits you.",
    print_btn: "Order a print",
    services_label: "Services",
    services_title: "Natural, sensitive and custom photo sessions.",
    services_text: "Portrait, couple, family, animal, urban shooting or event: each session is designed with simplicity and care.",
    services_btn: "Discover the services",
    insta_title: "Follow the Piclineart universe",
    insta_text: "Find the latest images, moods and updates on Instagram.",
    footer_text: "Fine art photography, prints and photo services.",
    footer_nav: "Navigation",
    footer_contact: "Contact",
    footer_legal: "Legal notice",
    footer_rights: "All rights reserved.",
    gallery_label: "Gallery",
    gallery_title: "Photo collections",
    gallery_text: "Explore the main themes of the Piclineart universe and order the print that resonates with you.",
    price_from: "Starting from",
    view_and_order: "View & order",
    order_this_print: "Order this print",
    order_label: "Order",
    order_title: "Order a print",
    order_text: "Fill out this form. Your request will be sent and you will be contacted shortly.",
    form_name: "Full name",
    form_email: "Email",
    form_country: "Country",
    form_photo: "Photo name",
    form_product: "Product type",
    form_format: "Format",
    form_frame: "Frame",
    form_usage: "Usage",
    form_message: "Additional message",
    estimated_price: "Estimated price",
    form_submit: "Send request",
    popup_title: "Request sent",
    popup_text: "Thank you. Your request has been sent successfully. You will be contacted soon.",
    popup_close: "Close",
    services_page_label: "Photo services",
services_page_title: "Natural, sensitive and elegant sessions.",
services_page_text: "Piclineart offers photo services designed with simplicity, softness and attention to detail.",

service_portrait_title: "Portrait",
service_portrait_text: "A simple and authentic session to capture a presence, a gaze, an energy.",
service_portrait_price: "Starting at €90",

service_couple_title: "Couple",
service_couple_text: "Natural and sincere images to tell a story of connection, without artifice.",
service_couple_price: "Starting at €140",

service_family_title: "Family",
service_family_text: "A gentle and lively session to keep true and luminous memories.",
service_family_price: "Starting at €160",

service_animal_title: "Animal",
service_animal_text: "A careful approach to photograph animals with naturalness and sensitivity.",
service_animal_price: "Starting at €90",

service_urban_title: "Urban shoot",
service_urban_text: "A more cinematic atmosphere in the city, with light, lines and movement.",
service_urban_price: "Starting at €110",

service_event_title: "Event",
service_event_text: "To capture an atmosphere, exchanges and strong moments with discretion.",
service_event_price: "Quote on request",

services_process_label: "Approach",
services_process_title: "A simple, smooth and human experience.",
services_process_text_1: "Each request starts with a conversation to understand the mood, the place, the intention and the desired result.",
services_process_text_2: "The goal is not just to freeze a moment, but to create images that feel true, natural and lasting.",

service_form_label: "Request",
service_form_title: "Request a photo service",
service_form_text: "Fill out this form to be contacted and discuss your project.",
service_form_type: "Service type",
service_form_location: "Preferred location",
service_form_date: "Preferred date",
service_form_budget: "Estimated budget",
service_form_submit: "Send request",
service_popup_text: "Thank you. Your service request has been sent successfully. You will be contacted soon.",

about_label: "About",
about_title: "A simple, sensitive and natural universe.",
about_intro: "For the past 3 years, Piclineart has developed a photographic approach guided by light, simplicity and quiet emotion.",

about_story_label: "Approach",
about_story_title: "Photographing without excess, leaving room for what matters most.",
about_story_text_1: "Passionate about photography, Piclineart aims to convey the simple beauty of natural scenes, soft light and sincere moments.",
about_story_text_2: "Between nature, sea, mountains, animals and sometimes portraiture, each photograph is imagined as an image to contemplate for a long time.",
about_story_text_3: "Without chasing effect for effect’s sake, the approach favors a refined, cinematic and sensitive aesthetic.",

about_values_label: "Vision",
about_values_title: "Images that breathe.",
about_values_text_1: "The Piclineart eye is built around textures, soft contrasts, visual silence and simple balance.",
about_values_text_2: "The idea is not only to show, but to suggest an atmosphere, a feeling, a memory.",

about_point_1: "Fine art photography and prints",
about_point_2: "Photo services on request",
about_point_3: "Delivery in France and Europe",
about_point_4: "Orders through direct contact",

contact_label: "Contact",
contact_title: "Get in touch with Piclineart",
contact_text: "For an order, a question or a photo service, you can write directly or follow the universe on Instagram.",

legal_label: "Information",
legal_title: "Legal notice & conditions",
legal_intro: "This page gathers the essential information regarding site publishing, orders, delivery and copyright.",

legal_editor_title: "1. Site editor",
legal_editor_text: "This site is published under the name Piclineart. For any request, you can write to: piclineart@proton.me",

legal_hosting_title: "2. Hosting",
legal_hosting_text: "The site is hosted via GitHub Pages. A final domain name may be added later.",

legal_orders_title: "3. Orders",
legal_orders_text_1: "Requests for prints or digital files are made through the website form. Sending a request does not automatically constitute a final confirmed order.",
legal_orders_text_2: "Each request is then followed by an email exchange to confirm details, selected options, timelines and the final amount.",

legal_prices_title: "4. Prices",
legal_prices_text: "The prices displayed on the website are indicative and may change depending on the support, format, type of frame, requested usage or printing and shipping conditions.",

legal_delivery_title: "5. Delivery",
legal_delivery_text: "Delivery is available in France and Europe. Delivery times and possible shipping fees are specified when the order is confirmed.",

legal_returns_title: "6. Returns and cancellations",
legal_returns_text: "Return, cancellation or refund conditions depend on the nature of the ordered product. Custom-made or on-demand prints may not be refundable except in the event of an issue observed upon receipt.",

legal_copyright_title: "7. Copyright",
legal_copyright_text_1: "All photographs, texts and visual elements on this website are protected by copyright.",
legal_copyright_text_2: "Any reproduction, use, distribution, modification or exploitation without prior written authorization is prohibited.",

legal_hd_title: "8. Digital files",
legal_hd_text: "HD files are provided according to the usage agreed upon during the order. Any professional, commercial or promotional use must be expressly authorized.",

legal_data_title: "9. Contact data",
legal_data_text: "Information sent through the forms is used only to respond to order or service requests. It is not sold to third parties.",
service_form_date_placeholder: "DD/MM/YYYY or preferred period",
service_form_budget_placeholder: "Example: €100 - €150",  
}
};

function initLanguageSwitch() {
  const langSwitch = document.getElementById("langSwitch");
  if (!langSwitch) return;

  let currentLang = localStorage.getItem("siteLang") || "fr";
  applyLanguage(currentLang);

  langSwitch.addEventListener("click", () => {
    currentLang = currentLang === "fr" ? "en" : "fr";
    localStorage.setItem("siteLang", currentLang);
    applyLanguage(currentLang);
  });
}

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  document.documentElement.lang = lang;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (!dict[key]) return;

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      if (el.hasAttribute("placeholder")) {
        el.placeholder = dict[key];
      } else {
        el.value = dict[key];
      }
    } else if (el.tagName === "OPTION") {
      el.textContent = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  const langSwitch = document.getElementById("langSwitch");
  if (langSwitch) {
    langSwitch.textContent = lang === "fr" ? "EN" : "FR";
  }
}

function initPhotoModal() {
  const modal = document.getElementById("photoModal");
  const openButtons = document.querySelectorAll(".open-photo-modal");
  const closeBtn = document.getElementById("closePhotoModal");
  const backdrop = document.getElementById("photoModalBackdrop");
  const prefillBtn = document.getElementById("prefillOrderBtn");

  if (!modal || !openButtons.length) return;

  const modalImage = document.getElementById("modalImage");
  const modalCollection = document.getElementById("modalCollection");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");

  openButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const currentLang = localStorage.getItem("siteLang") || "fr";

      modalImage.src = btn.dataset.image;
      modalImage.alt = btn.dataset.title;
      modalCollection.textContent = btn.dataset.collection;
      modalTitle.textContent = btn.dataset.title;
      modalDescription.textContent =
        currentLang === "fr" ? btn.dataset.descriptionFr : btn.dataset.descriptionEn;

      prefillBtn.dataset.photoTitle = btn.dataset.title;

      modal.classList.add("active");
      document.body.classList.add("no-scroll");
    });
  });

  const closeModal = () => {
    modal.classList.remove("active");
    document.body.classList.remove("no-scroll");
  };

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  if (prefillBtn) {
    prefillBtn.addEventListener("click", () => {
      const photoInput = document.getElementById("photoName");
      if (photoInput) {
        photoInput.value = prefillBtn.dataset.photoTitle || "";
      }
      closeModal();
    });
  }
}

function initOrderForm() {
  const form = document.getElementById("orderFormElement");
  if (!form) return;

  const productType = document.getElementById("productType");
  const format = document.getElementById("format");
  const frame = document.getElementById("frame");
  const usage = document.getElementById("usage");
  const priceEl = document.getElementById("estimatedPrice");
  const popup = document.getElementById("successPopup");
  const closePopup = document.getElementById("closeSuccessPopup");

  const updatePrice = () => {
    let price = 29;

    const product = productType.value;
    const selectedFormat = format.value;
    const selectedFrame = frame.value;
    const selectedUsage = usage.value;

    if (product === "Fichier numérique HD") {
      price = 10;
    } else {
      if (selectedFormat === "20x30") price = 29;
      if (selectedFormat === "30x45") price = 49;
      if (selectedFormat === "50x70") price = 79;

      if (
        selectedFrame === "Encadré noir" ||
        selectedFrame === "Encadré bois" ||
        selectedFrame === "Encadré blanc"
      ) {
        price += 25;
      }

      if (product === "Poster") {
        price -= 5;
      }

      if (product === "Tirage encadré" && selectedFrame === "Sans encadrement") {
        price += 25;
      }
    }

    if (product === "Fichier numérique HD" && selectedUsage === "Professionnel") {
      price = 10;
    }

    priceEl.textContent = `${price} €`;
  };

  [productType, format, frame, usage].forEach(el => {
    if (el) el.addEventListener("change", updatePrice);
  });

  updatePrice();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const honeypot = form.querySelector(".honeypot");
    if (honeypot && honeypot.value.trim() !== "") return;

    const formData = new FormData(form);

    const payload = {
      type: "photo_order",
      fullName: formData.get("fullName"),
      email: formData.get("email"),
      country: formData.get("country"),
      photoName: formData.get("photoName"),
      productType: formData.get("productType"),
      format: formData.get("format"),
      frame: formData.get("frame"),
      usage: formData.get("usage"),
      message: formData.get("message"),
      estimatedPrice: priceEl.textContent
    };

    try {
      // À remplacer par ton URL de Cloudflare Worker ou webhook Telegram plus tard
      // await fetch("https://TON-WORKER-URL", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(payload)
      // });

      console.log("Payload à envoyer vers Telegram :", payload);

      form.reset();
      updatePrice();

      if (popup) popup.classList.add("active");
    } catch (error) {
      console.error("Erreur envoi formulaire :", error);
      alert("Une erreur est survenue. Merci de réessayer.");
    }
  });

  if (closePopup && popup) {
    closePopup.addEventListener("click", () => {
      popup.classList.remove("active");
    });
  }
}

function disableRightClickOnImages() {
  document.body.classList.add("no-right-click");

  document.addEventListener("contextmenu", (e) => {
    if (e.target.tagName === "IMG") {
      e.preventDefault();
    }
  });
}