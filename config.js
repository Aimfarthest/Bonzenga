// ===== Infos modifiables par le client =====
window.CONFIG = {
  nom: "BONZENGA",
  siteUrl: "https://bonzenga.netlify.app",
  whatsapp: "243846484148",
  telephone: "+243 817 858 776",
  adresse: "204 rue Tshibambi, commune de Kintambo, Kinshasa",
  devise: "$", deviseSecondaire: "FC",
  selection: ["perruque-lisse-glueless", "perruque-lisse-bandeau", "perruque-ondulee-glueless", "perruque-kinky-curly-glueless", "perruque-body-wave", "perruque-burmese-curly-glueless"],
  reseaux: {
    instagram: "https://www.instagram.com/bonzenga_by_chag",
    tiktok: "https://vm.tiktok.com/ZS9PmXfft4AbP-XFBQZ/",
    facebook: "https://www.facebook.com/share/1dDH61Lma4/"
  },
  lienAvisGoogle: "",                  // TODO: lien « Laisser un avis Google »
  zones: [
    { id: "z1", nom: "Zone 01", fraisCDF: 8000, quartiers: ["La Gombe", "Kinshasa", "Barumbu", "Kintambo", "Lingwala", "Ngaliema", "Ma Campagne", "UPN", "DGC", "Pompage", "Kalamu", "Kasa-Vubu", "Ngiri-Ngiri", "Bandalungwa", "Bumbu", "Makala"] },
    { id: "z2", nom: "Zone 02", fraisCDF: 11000, quartiers: ["Selembao", "Lemba", "Mont-Ngafula", "Kisenso", "Limete", "Matete", "Ngaba"] }
  ],
  paiements: ["À la livraison", "Mobile Money", "Virement", "Acompte"],
  promos: { "BIENVENUE": 10 },         // code -> % de remise
  ids: { ga4: "", metaPixel: "", tiktokPixel: "" } // vide = non chargé
};
