import { describe, it, expect } from 'vitest'
import { calculerTotal } from './panier'
describe('calculerTotal', () => {
 it('retourne 0 pour un panier vide', () => {
 expect(calculerTotal([])).toBe(0)
 })
 it('additionne prix x quantité', () => {
 const panier = [{ prix: 100, quantite: 2 }, { prix: 50, quantite: 1 }]
 expect(calculerTotal(panier)).toBe(250)
 })
})
