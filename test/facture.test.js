import { describe, it, expect } from 'vitest'
import { calculerFacture } from '../src/facture.js'

const panier = [
  { prix: 20, quantite: 2 },
  { prix: 15, quantite: 1 }
]

describe('calculerFacture', () => {
  it('sans option : livraison offerte (55 € ≥ 50 €)', () => {
    expect(calculerFacture(panier)).toEqual({
      sousTotal: 55, apresRemise: 55, frais: 0, total: 55
    })
  })

  it('avec MOINS5 : 50 € après remise, livraison toujours offerte', () => {
    expect(calculerFacture(panier, { code: 'MOINS5' })).toEqual({
      sousTotal: 55, apresRemise: 50, frais: 0, total: 50
    })
  })

  it('avec BIENVENUE10 : 49,50 € après remise, livraison payante', () => {
    expect(calculerFacture(panier, { code: 'BIENVENUE10' })).toEqual({
      sousTotal: 55, apresRemise: 49.5, frais: 4.9, total: 54.4
    })
  })

  it('en express : 9,90 € de livraison', () => {
    expect(calculerFacture(panier, { express: true })).toEqual({
      sousTotal: 55, apresRemise: 55, frais: 9.9, total: 64.9
    })
  })

  it('panier vide : seuls les frais standard sont facturés', () => {
    expect(calculerFacture([])).toEqual({
      sousTotal: 0, apresRemise: 0, frais: 4.9, total: 4.9
    })
  })
})