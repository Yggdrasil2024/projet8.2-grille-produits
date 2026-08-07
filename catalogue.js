// Le pont JS -> page. À recopier tel quel dans chaque projet S7 à S9.
const sortie = document.querySelector("#sortie");
function afficher(html) {
  sortie.innerHTML += html;
}
//code js propre au projet

let catalog = [
  /* {id:, name:, price:, category:, stock:, image: }*/
  {
    id: 1,
    name: "Mangue José",
    price: 3.5,
    category: "fruits",
    stock: 20,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/a/a4/Mangues_Jos%C3%A9.jpg?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original",
    reduction: false,
  },
  {
    id: 2,
    name: "Fruit de la Passion",
    price: 4.2,
    category: "fruits",
    stock: 0,
    image:
      "https://www.alexetalex.com/wp-content/uploads/2019/09/87789559_s.jpg",
    reduction: false,
  },
  {
    id: 3,
    name: "Manioc",
    price: 1.8,
    category: "legumes",
    stock: 50,
    image:
      "https://iod.keplrstatic.com/api/c_fill,dpr_auto,g_north,f_auto,q_70,w_1100/mon_marche/7861_Manioc.jpg",
    reduction: false,
  },
  {
    id: 4,
    name: "Gombo",
    price: 2.1,
    category: "legumes",
    stock: 35,
    image:
      "https://enviesdafrique.fr/wp-content/uploads/2023/03/shutterstock_344153543-scaled-1-scaled.jpg",
    reduction: false,
  },
  {
    id: 5,
    name: "Huile de Palme Rouge",
    price: 6.5,
    category: "epicerie",
    stock: 15,
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/16/Palm_Oils_-_outer_pulp_vs_kernel_from_African_Oil_Palm_-_Elaeis_guineenisis.jpg?utm_source=fr.wikipedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
    reduction: false,
  },
  {
    id: 6,
    name: "Piment Oiseau",
    price: 1.5,
    category: "epicerie",
    stock: 100,
    image:
      "https://www.engrainetoi.com/2983-large_default/graines-piment-de-thailande-piment-oiseau-pepper-hot-seeds.jpg",
    reduction: false,
  },
  {
    id: 7,
    name: "Ananas Pain de Sucre",
    price: 3.9,
    category: "fruits",
    stock: 12,
    image:
      "https://iod.keplrstatic.com/api/c_fill,dpr_auto,g_north,f_auto,q_70,w_1100/mon_marche/5135_L_ANANAS_PAIN_DE_SUCRE.jpg",
    reduction: false,
  },
  {
    id: 8,
    name: "Patate Douce",
    price: 2.3,
    category: "legumes",
    stock: 0,
    image:
      "https://images.radio-canada.ca/q_auto,w_991/v1/alimentation/ingredient/16x9/ingredient-patate-douce.jpg",
    reduction: false,
  },
  {
    id: 9,
    name: "Lait de Coco",
    price: 2.8,
    category: "epicerie",
    stock: 40,
    image:
      "https://cache.marieclaire.fr/data/photo/w1000_c17/cuisine/4p/photo-de-lait-de-coco-1.webp",
    reduction: false,
  },
  {
    id: 10,
    name: "Papaye Solo",
    price: 3.1,
    category: "fruits",
    stock: 18,
    image:
      "https://blog.mon-marche.fr/wp-content/uploads/2021/08/Sans-titre-28.jpg",
    reduction: false,
  },
  {
    id: 11,
    name: "Corossol",
    price: 5.5,
    category: "fruits",
    stock: 8,
    image:
      "https://www.croq-kilos.com/sites/default/files/styles/800px/public/2025-03/30396-1197-les-bienfaits-du-corossol-un-fruit-aux-vertus-exceptionnelles.webp",
    reduction: false,
  },
  {
    id: 12,
    name: "Banane Plantain",
    price: 2.0,
    category: "legumes",
    stock: 60,
    image:
      "https://ethnoplants.com/3582-large_default/musa-paradisiaca-banane-plantain-graines.jpg",
    reduction: false,
  },
  {
    id: 13,
    name: "Igname",
    price: 2.9,
    category: "legumes",
    stock: 25,
    image:
      "https://www.maceo-groupe.fr/wp-content/uploads/2023/07/TAS_IGNAMES-800x800.jpg",
    reduction: false,
  },
  {
    id: 14,
    name: "Gousses de Vanille",
    price: 8.9,
    category: "epicerie",
    stock: 30,
    image:
      "https://www.lessecretsduchef.be/38250-thickbox_default/gousses-de-vanille-de-madagascar-bio-3-pcs.jpg",
    reduction: false,
  },
  {
    id: 15,
    name: "Bâton de Cannelle",
    price: 3.2,
    category: "epicerie",
    stock: 0,
    image: "https://www.biovie.fr/1929-pdt_540/baton-cannelle-bio-200g.webp",
    reduction: false,
  },
  {
    id: 16,
    name: "Litchi",
    price: 4.8,
    category: "fruits",
    stock: 14,
    image: "https://m.media-amazon.com/images/I/81F6bQaa2NL._SX450_.jpg",
    reduction: false,
  },
  {
    id: 17,
    name: "Fruit à Pain",
    price: 3.0,
    category: "legumes",
    stock: 10,
    image:
      "https://www.maceo-groupe.fr/wp-content/uploads/2022/08/Fruit-A-Pain-astuce-du-chef-leriche-maceo-800x590.jpg",
    reduction: false,
  },
  {
    id: 18,
    name: "Sirop de Citronnelle",
    price: 4.5,
    category: "epicerie",
    stock: 22,
    image:
      "https://monin.ch/wp-content/uploads/2022/07/Monin-Sirup-Zitronengras_1000x1500.jpg",
    reduction: false,
  },
  {
    id: 19,
    name: "Carambole",
    price: 2.7,
    category: "fruits",
    stock: 0,
    image:
      "https://www.jaimefruitsetlegumes.ca/wp-content/uploads/2019/09/carambole-e1634827041650-700x700.jpg",
    reduction: false,
  },
  {
    id: 20,
    name: "Pâté de Piment Forte",
    price: 3.8,
    category: "epicerie",
    stock: 45,
    image:
      "https://res.cloudinary.com/dtmpnntnf/image/fetch/c_limit,w_1920/f_webp/q_auto/v1/https://cuisinez.tele.quebec/Images/img/ea147728-dec2-4100-8937-bce4a429dd18/aad21422-3c48-4bee-97b8-ec22ade715bd/32a067eb-45d1-418c-97b5-0f07c08558e5.jpg%3Fts%3D1659718182",
    reduction: false,
  },
];

/**
 * formatte une monnaie dans le bon format
 * @param {number} amount - le montant à formatter
 * @param {string} regionString - le code de la region (ex: fr-FR, en-EN, ...)
 * @param {string} currency - le code à trois lettre (ex: XAF, EUR, USD, ...)
 * @returns {string} - la monnaie formattée avec symbole
 */
const currencyFormat = (amount, regionString, currency) => {
  const errTemplate = " have to be a ";

  if (
    typeof amount !== "number" ||
    typeof regionString !== "string" ||
    typeof currency !== "string"
  )
    return `${amount}${errTemplate}number, ${regionString}${errTemplate}string and ${currency}${errTemplate}string`;

  return new Intl.NumberFormat(regionString, {
    style: "currency",
    currency: currency,
  }).format(amount);
};

/**
 * renvoie un catalogue filtré
 * @param {array} catalog - catalogue à filter
 * @param {string} filterTerm - le terme de filtrage
 * @returns {array} le catalog filtré
 */
const filterByCategory = (catalog, filterTerm) => {
  const errTemplate = " have to be a ";

  if (!Array.isArray(catalog) || typeof filterTerm !== "string") {
    console.log(
      `${catalog}${errTemplate}array, ${filterTerm}${errTemplate}string`,
    );
    return [];
  }

  return catalog.filter((item) => item.category === filterTerm);
};

/**
 * renvoie un catalogue de prix inferieur
 * au terme de filtrage
 * @param {array} catalog - le catalogue à filtré
 * @param {number} filterTerm - le terme de filtrage
 * @returns {array} - le catalogue filtré
 */
const filterByPrice = (catalog, filterTerm) => {
  const errTemplate = " have to be a ";

  if (!Array.isArray(catalog) || typeof filterTerm !== "number") {
    console.log(
      `${catalog}${errTemplate}object, ${filterTerm}${errTemplate}number`,
    );
    return [];
  }

  return catalog.filter((item) => item.price < filterTerm);
};

/**
 * retourne un catalogue en format html
 * @param {array} catalog - le catalogue
 * @returns {array} - l'html correspondant
 */
const returnCatalog = (catalog) => {
  let renderedCatalog = "";
  for (const item of catalog) {
    renderedCatalog += `<article class="card">
            <div class="badges">
              ${item.reduction ? '<span class="badge reduction-badge">-10%</span>' : ""}
              ${item.stock === 0 ? '<span class="badge stock-badge">rupture de stock</span>' : ""}
            </div>

            <img class="card-img" src="${item.image}" alt="image de ${item.name}">
            <div class="card-body">
                <span class="badge ${item.category} categorie">${item.category}</span>
                <h3 class="product-name">${item.name}</h3>
                <div class="card-prices">
                  ${item.reduction ? `<span class="product-former-price">${currencyFormat(Number((item.price / 0.9).toFixed(2)), "fr-FR", "EUR")}</span>` : ""}
                  <span class="product-price">${currencyFormat(item.price, "fr-FR", "EUR")}</span>
                </div>
                <button class="btn-panier">
        <i class="fa-solid fa-cart-shopping"></i> Ajouter au panier
    </button>
            </div>
        </article>`;
  }

  return renderedCatalog;
};

/**
 * realise une reduction de -10% sur
 * tous le article du catalog
 * @param {array} catalog - le catalogue avec les prix originaux
 * @returns {array} - le catalogue avec les prix reduits
 */
const discount = (catalog) => {
  return catalog.map((item) => {
    return {
      ...item,
      price: Number((item.price * 0.9).toFixed(2)),
      reduction: true,
    };
  });
};

/**
 * calcul la valeur totale du stock disponible
 * @param {array} catalog - catalogue
 * @returns {number} - le prix total
 */
const reduce = (catalog) => {
  return catalog.reduce((total, item) => {
    return total + item.price * item.stock;
  }, 0);
};

/**
 * injecte l'ecart synthèse
 * @param {array} catalog - catalogue dans dont on affiche les donnée
 * @returns {string} le code html a injecter
 */
const afficherEcartSynthese = (catalog) => {
  const ecartSynthese = document.querySelector("#ecart-synthese");
  const total = reduce(catalog);
  ecartSynthese.innerHTML += `<p>produits affichés: <span>${catalog.length}</span></p>
          <p>valeurs totales du stock: <span>${currencyFormat(total, "fr-FR", "EUR")}</span></p>`;
};

/**
 * permet de renvoyer un catalogue ranger
 * par ordre de prix
 * @param {array} catalog - catalog en desordre
 * @param {boolean} - l'ordre du rangement
 * @param {array} - le catalogue rangé
 */
const sortCard = (catalog, reverse = false) => {
  return [...catalog].sort((a, b) =>
    reverse ? a.price - b.price : b.price - a.price,
  );
};

const catalog1 = filterByCategory(catalog, "fruits");
const catalog2 = filterByPrice(catalog, 2);
const catalog3 = discount(catalog);

//affichage du catalogue
afficher(returnCatalog(sortCard(catalog3, true)));
afficherEcartSynthese(catalog3);
