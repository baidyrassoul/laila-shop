import Visual from './Visual'
import Icon from './Icons'
import { formatPrice } from '../data/products'

export default function ProductCard({ product, navigate, addToCart, toggleFavorite, favorites }) {
  const open = () => navigate('product', { id: product.id })
  const isFavorite = favorites.includes(product.id)

  return (
    <article className="product-card">
      <div
        className="product-card-visual"
        onClick={open}
        onKeyDown={(event) => event.key === 'Enter' && open()}
        role="button"
        tabIndex={0}
        aria-label={`Voir ${product.name}`}
      >
        <Visual product={product} />
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <button
          type="button"
          className={`favorite-button ${isFavorite ? 'is-active' : ''}`}
          onClick={(event) => {
            event.stopPropagation()
            toggleFavorite(product.id)
          }}
          aria-label={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
        >
          <Icon name="heart" size={19} />
        </button>
        <span className="card-visual-hint">Découvrir</span>
      </div>
      <div className="product-card-info">
        <div className="product-card-head">
          <button type="button" className="product-name" onClick={open}>{product.name}</button>
          <span className="product-price">{formatPrice(product.price)}</span>
        </div>
        <p className="product-subtitle">{product.subtitle}</p>
        <div className="product-card-foot">
          <span className="product-color"><i style={{ background: product.color }} /> {product.colorName}</span>
          <button type="button" className="quick-add" onClick={() => addToCart(product, product.sizes[0])} aria-label={`Ajouter ${product.name} au panier`}>
            <Icon name="plus" size={18} />
          </button>
        </div>
      </div>
    </article>
  )
}
