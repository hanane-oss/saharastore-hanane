
export function calculerTotal(prix, quantite) {
  return prix * quantite;
}

export function ajouterAuPanier(panier, produit) {
  return [...panier, produit];
}
