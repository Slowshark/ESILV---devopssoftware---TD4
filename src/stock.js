export function verifierStock (stock, produitId, quantite) {
  if (!Object.hasOwn(stock, produitId)) {
    throw new Error('Produit inconnu')
  }
  if (!Number.isInteger(quantite) || quantite <= 0) {
    throw new Error('Quantité invalide')
  }
  return quantite <= stock[produitId]
}