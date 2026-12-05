import Icon from './Icons'
import Visual from './Visual'
import { formatPrice } from '../data/products'

const FREE_SHIPPING = 50000

export default function CartDrawer({ open, onClose, items, subtotal, updateQuantity, removeFromCart, navigate }) {
  const remaining = Math.max(0, FREE_SHIPPING - subtotal)
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100)

  return (
    <div className={`cart-layer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
      <div className="cart-backdrop" onClick={onClose} role="presentation" />
      <aside className="cart-drawer" aria-label="Votre panier">
        <div className="cart-head">
          <div>
            <p className="eyebrow">Votre sélection</p>
            <h2>Le panier</h2>
          </div>
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fermer le panier">
            <Icon name="close" />
          </button>
        </div>
        <div className="shipping-progress">
          <p>{remaining > 0 ? `Encore ${formatPrice(remaining)} pour la livraison offerte` : 'La livraison est offerte ✦'}</p>
          <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        </div>
        <div className="cart-items">
          {items.length === 0 && (
            <div className="cart-empty">
              <Icon name="bag" size={34} />
              <p>Votre panier attend sa première pièce.</p>
              <button type="button" className="button button-dark" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>
                Découvrir la collection
              </button>
            </div>
          )}
          {items.map((item) => (
            <div className="cart-item" key={item.key}>
              <div className="cart-item-visual"><Visual product={item.product} /></div>
              <div className="cart-item-body">
                <div className="cart-item-top">
                  <div>
                    <strong>{item.product.name}</strong>
                    <small>{item.product.colorName} · Taille {item.size}</small>
                  </div>
                  <button type="button" className="icon-button" onClick={() => removeFromCart(item.key)} aria-label="Retirer du panier">
                    <Icon name="close" size={17} />
                  </button>
                </div>
                <div className="cart-item-bottom">
                  <div className="quantity">
                    <button type="button" onClick={() => updateQuantity(item.key, -1)} aria-label="Diminuer"><Icon name="minus" size={14} /></button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => updateQuantity(item.key, 1)} aria-label="Augmenter"><Icon name="plus" size={14} /></button>
                  </div>
                  <strong>{formatPrice(item.product.price * item.quantity)}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
        {items.length > 0 && (
          <div className="cart-foot">
            <div className="cart-total"><span>Sous-total</span><strong>{formatPrice(subtotal)}</strong></div>
            <p>Les frais de livraison sont calculés à l'étape suivante.</p>
            <button type="button" className="button button-dark button-wide" onClick={() => navigate('checkout')}>
              Passer commande <Icon name="arrow" size={18} />
            </button>
            <button type="button" className="text-button" onClick={onClose}>Continuer mes achats</button>
          </div>
        )}
      </aside>
    </div>
  )
}
