
import { describe, it, expect } from 'vitest';
import { calculerTotal, ajouterAuPanier } from '../src/panier.js';

describe('Tests du panier', () => {

  it('calcule le total correctement', () => {
    expect(calculerTotal(100, 2)).toBe(200);
  });

  it('ajoute un produit au panier', () => {
    const panier = [];
    const produit = { nom: 'PC', prix: 5000 };

    const resultat = ajouterAuPanier(panier, produit);

    expect(resultat).toHaveLength(1);
    expect(resultat[0]).toEqual(produit);
  });

});
