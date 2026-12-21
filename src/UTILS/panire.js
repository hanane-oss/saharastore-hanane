export function calculerTotal(articles) {
 return articles.reduce((total, a) => total + a.prix * a.quantite, 0)
}
