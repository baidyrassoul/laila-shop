import { useState } from 'react'
import Visual from '../components/Visual'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icons'
import { formatPrice, products } from '../data/products'

const views = [
  { id: 'front', label: 'Face' },
  { id: 'detail', label: 'Détail' },
]

export default function ProductDetail({ navigate, addToCart, toggleFavorite, favorites, productId }) {
  const product = products.find((item) => item.id === productId)
  const [activeView, setActiveView] = useState('front')
  const [size, setSize] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [openSection, setOpenSection] = useState('description')

  if (!product) {
    return (
      <div className="no-results">
        <h1>Cette pièce n'est plus disponible.</h1>
        <button type="button" className="button button-dark" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>Retour à la boutique</button>
      </div>
    )
  }

  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4)
  const isFavorite = favorites.includes(product.id)
  const canAdd = size || product.sizes.length === 1

  const add = () => {
    if (!canAdd) return
    addToCart(product, size || product.sizes[0], quantity)
  }

  const sections = [
    { id: 'description', title: 'L’histoire de la pièce', content: <p>{product.story}</p> },
    {
      id: 'details',
      title: 'Coupe & détails',
      content: <ul>{product.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>,
    },
    {
      id: 'matieres',
      title: 'Matière & entretien',
      content: <><p>{product.materials}</p><p>{product.care}</p></>,
    },
    {
      id: 'livraison',
      title: 'Livraison & retours',
      content: <p>Livraison à Dakar en 24 à 48 h, offerte dès 50 000 FCFA. Retours sous 14 jours, sur simple demande.</p>,
    },
  ]

  return (
    <div className="product-page">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <button type="button" onClick={() => navigate('home')}>Accueil</button>
        <span>/</span>
        <button type="button" onClick={() => navigate('catalog', { category: product.category })}>{product.category}</button>
        <span>/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-layout">
        <div className="product-gallery">
          <div className="gallery-main"><Visual product={product} view={activeView} /></div>
          <div className="gallery-thumbs">
            {views.map((view) => (
              <button
                type="button"
                key={view.id}
                className={activeView === view.id ? 'is-active' : ''}
                onClick={() => setActiveView(view.id)}
                aria-label={`Voir ${view.label.toLowerCase()}`}
              >
                <Visual product={product} view={view.id} />
                <span>{view.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          {product.badge && <span className="product-badge product-badge-static">{product.badge}</span>}
          <p className="eyebrow">{product.category} · Collection 2026</p>
          <h1>{product.name}</h1>
          <p className="product-lead">{product.subtitle}</p>
          <p className="product-price-large">{formatPrice(product.price)}</p>

          <div className="option-block">
            <div className="option-head">
              <span>Coloris</span>
              <strong>{product.colorName}</strong>
            </div>
            <span className="color-dot-large" style={{ background: product.color }} aria-hidden="true" />
          </div>

          <div className="option-block">
            <div className="option-head">
              <span>Taille</span>
              <button type="button" className="link-underline" onClick={() => navigate('journal')}>Guide des tailles</button>
            </div>
            <div className="size-options">
              {product.sizes.map((option) => (
                <button
                  type="button"
                  key={option}
                  className={size === option ? 'is-selected' : ''}
                  onClick={() => setSize(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            {!canAdd && <p className="size-hint">Choisissez une taille pour continuer.</p>}
          </div>

          <div className="purchase-row">
            <div className="quantity quantity-large">
              <button type="button" onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Diminuer"><Icon name="minus" size={15} /></button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity(quantity + 1)} aria-label="Augmenter"><Icon name="plus" size={15} /></button>
            </div>
            <button type="button" className="button button-dark button-wide" onClick={add}>
              Ajouter au panier <Icon name="arrow" size={18} />
            </button>
            <button
              type="button"
              className={`icon-button favorite-large ${isFavorite ? 'is-active' : ''}`}
              onClick={() => toggleFavorite(product.id)}
              aria-label="Ajouter aux favoris"
            >
              <Icon name="heart" size={22} />
            </button>
          </div>

          <p className="delivery-note"><Icon name="truck" size={18} /> Livraison offerte dès 50 000 FCFA · Retours sous 14 jours</p>

          <div className="accordions">
            {sections.map((section) => (
              <div className={`accordion ${openSection === section.id ? 'is-open' : ''}`} key={section.id}>
                <button type="button" onClick={() => setOpenSection(openSection === section.id ? '' : section.id)}>
                  {section.title}
                  <Icon name="chevron" size={18} />
                </button>
                {openSection === section.id && <div className="accordion-body">{section.content}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="section section-related">
          <div className="section-head">
            <p className="eyebrow">Dans le même esprit</p>
            <h2>Vous aimerez aussi</h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                navigate={navigate}
                addToCart={addToCart}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
