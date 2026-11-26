// ===== Infos modifiables par le client =====
window.CONFIG = {
  nom: "Bonzenga by Chag",
  siteUrl: "https://bonzengabychag.netlify.app", // TODO: remplacer par le vrai domaine
  whatsapp: "243846484148",
  telephone: "+243 817 858 776",
  email: "Abichagngoma99@gmil.com",    // TODO: vérifier l'orthographe (gmail ?)
  adresse: "204 rue Tshibambi, commune de Kintambo, Kinshasa",
  horaires: "24h/24, 7j/7",
  devise: "$", deviseSecondaire: "CDF", tauxCDF: 2800, // TODO: taux à confirmer
  reseaux: {
    instagram: "https://www.instagram.com/bonzenga_by_chag",
    tiktok: "https://vm.tiktok.com/ZS9PmXfft4AbP-XFBQZ/",
    facebook: "https://www.facebook.com/share/1dDH61Lma4/"
  },
  lienAvisGoogle: "",                  // TODO: lien « Laisser un avis Google »
  zones: [                             // TODO: tarifs à confirmer
    { id: "z1", nom: "Kintambo et communes proches", frais: 0 },
    { id: "z2", nom: "Autres communes de Kinshasa", frais: 0 },
    { id: "retrait", nom: "Retrait à la boutique (Kintambo)", frais: 0 }
  ],
  paiements: ["À la livraison", "Mobile Money", "Virement", "Acompte"],
  acomptePourcent: 30,                 // TODO: à confirmer
  promos: { "BIENVENUE": 10 },         // code -> % de remise
  ids: { ga4: "", metaPixel: "", tiktokPixel: "" } // vide = non chargé
};
