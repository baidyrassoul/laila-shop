import Visual from '../components/Visual'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icons'
import { products, formatPrice } from '../data/products'

const countOf = (category) => products.filter((product) => product.category === category).length
const firstOf = (category) => products.find((product) => product.category === category)

export default function Home({ navigate, addToCart, toggleFavorite, favorites }) {
  const hero = products[0]
  const editorial = products[1]
  const newArrivals = products.filter((product) => product.badge === 'Nouveau').slice(0, 4)
  const categories = [
    { label: 'Robes', product: firstOf('Robes'), count: countOf('Robes') },
    { label: 'Manteaux', product: firstOf('Manteaux'), count: countOf('Manteaux') },
    { label: 'Accessoires', product: firstOf('Accessoires'), count: countOf('Accessoires') },
  ]

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker"><span className="hero-kicker-line" /> Nouvelle collection · Dakar</p>
          <h1>L'allure<br /><em>tranquille.</em></h1>
          <p className="hero-sub">Des pièces en petite série, dessinées pour la lumière de Dakar et le rythme des journées qui comptent.</p>
          <div className="hero-actions">
            <button type="button" className="button button-dark" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>
              Découvrir la collection <Icon name="arrow" size={18} />
            </button>
            <button type="button" className="text-button" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>Voir les nouveautés</button>
          </div>
          <ul className="hero-facts">
            <li><strong>24–48 h</strong><span>Livraison à Dakar</span></li>
            <li><strong>Wave · OM</strong><span>Paiement mobile</span></li>
            <li><strong>Sans compte</strong><span>Commande en 2 min</span></li>
          </ul>
        </div>
        <div className="hero-stage">
          <div className="hero-glow" aria-hidden="true" />
          <figure className="hero-photo">
            <Visual product={hero} view="front" />
            <figcaption><span>01</span> Robe Ariane — soie lavée <em>{formatPrice(hero.price)}</em></figcaption>
          </figure>
          <figure className="hero-detail" aria-hidden="true">
            <Visual product={hero} view="detail" />
            <figcaption>Détail · ourlet roulotté</figcaption>
          </figure>
          <div className="hero-seal" aria-hidden="true">Laïla<small>Dakar · 2026</small></div>
        </div>
      </section>

      <section className="section section-categories">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Le vestiaire</p>
            <h2>Par où commencer ?</h2>
          </div>
          <p className="section-intro">Des pièces faciles à vivre, à porter ensemble ou séparément.</p>
        </div>
        <div className="category-grid">
          {categories.map((category) => (
            <button
              type="button"
              className="category-tile"
              key={category.label}
              onClick={() => navigate('catalog', { category: category.label })}
            >
              <span className="category-visual"><Visual product={category.product} /></span>
              <span className="category-content">
                <small>{category.count} pièces</small>
                <strong>{category.label}</strong>
              </span>
              <span className="category-arrow"><Icon name="arrow" size={18} /></span>
            </button>
          ))}
          <button type="button" className="category-tile category-tile-all" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>
            <span className="category-all-arrow"><Icon name="arrow" size={32} /></span>
            <span className="category-content">
              <small>{products.length} pièces</small>
              <strong>Tout voir</strong>
            </span>
          </button>
        </div>
      </section>

      <section className="section section-new">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Tout juste arrivé</p>
            <h2>Les incontournables</h2>
          </div>
          <button type="button" className="text-button" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>
            Voir toutes les pièces <Icon name="arrow" size={17} />
          </button>
        </div>
        <div className="product-grid">
          {newArrivals.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              navigate={navigate}
              addToCart={addToCart}
              toggleFavorite={toggleFavorite}
              favorites={favorites}
            />
          ))}
        </div>
      </section>

      <section className="statement">
        <p className="eyebrow">La maison</p>
        <h2>Le luxe, c'est<br /><em>la simplicité.</em></h2>
        <p>Des matières choisies, des coupes nettes, et le temps de bien faire. Chaque pièce est pensée pour durer plus qu'une saison.</p>
        <button type="button" className="button button-light" onClick={() => navigate('journal')}>
          Notre histoire <Icon name="arrow" size={18} />
        </button>
      </section>

      <section className="editorial">
        <div className="editorial-visual"><Visual product={editorial} view="front" /></div>
        <div className="editorial-text">
          <p className="eyebrow">Le monde Laïla</p>
          <h2>Née à Dakar, pensée pour durer.</h2>
          <p>Des pièces choisies pour leur ligne, leur matière et la manière dont elles accompagnent le quotidien. Ici, l'élégance se porte sans effort.</p>
          <p>Nous travaillons en petites séries avec des ateliers locaux, pour garder du temps à chaque geste et à chaque finition.</p>
          <button type="button" className="button button-outline" onClick={() => navigate('journal')}>
            Découvrir notre histoire <Icon name="arrow" size={18} />
          </button>
        </div>
      </section>

      <section className="section values">
        <div><Icon name="truck" size={26} /><h3>Livraison à Dakar</h3><p>24 à 48 h, offerte dès 50 000 FCFA d'achat.</p></div>
        <div><Icon name="star" size={26} /><h3>Paiement mobile</h3><p>Wave, Orange Money ou paiement à la livraison.</p></div>
        <div><Icon name="heart" size={26} /><h3>Commande sans compte</h3><p>Aucun mot de passe requis, en 2 minutes.</p></div>
        <div><Icon name="return" size={26} /><h3>Retours faciles</h3><p>14 jours pour changer d'avis, sans formalité.</p></div>
      </section>

      <section className="section section-quotes">
        <div className="section-head section-head-split">
          <div>
            <p className="eyebrow">Elles portent Laïla</p>
            <h2>Des mots qui nous vont si bien.</h2>
          </div>
          <div className="rating"><span className="stars">★★★★★</span><small>4,9/5 · 128 avis</small></div>
        </div>
        <div className="quote-grid">
          <blockquote><span className="quote-stars">★★★★★</span>« La robe Ariane est devenue ma pièce de tous les jours. Le tombé est incroyable. »<cite>— Aminata, Dakar</cite></blockquote>
          <blockquote><span className="quote-stars">★★★★★</span>« Le manteau Céleste est exactement ce que je cherchais : net, doux, intemporel. »<cite>— Fatou, Thiès</cite></blockquote>
          <blockquote><span className="quote-stars">★★★★★</span>« Des pièces qui font leur effet sans jamais en faire trop. Je recommande. »<cite>— Awa, Saint-Louis</cite></blockquote>
        </div>
      </section>
    </>
  )
}
