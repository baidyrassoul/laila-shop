import { useEffect, useState } from 'react'
import { products } from './data/products'
import Header from './components/Header'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import Icon from './components/Icons'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductDetail from './pages/ProductDetail'
import Checkout from './pages/Checkout'
import Journal, { Legal } from './pages/Journal'
import './styles.css'

const readStorage = (key, fallback) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function SearchOverlay({ onClose, onSelect }) {
  const [query, setQuery] = useState('')
  const results = query.trim()
    ? products.filter((product) =>
        `${product.name} ${product.subtitle} ${product.category} ${product.colorName}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      )
    : products.filter((product) => product.badge === 'Nouveau').slice(0, 4)

  return (
    <div className="overlay" onClick={onClose} role="presentation">
      <div className="search-panel" onClick={(event) => event.stopPropagation()} role="dialog" aria-label="Recherche">
        <div className="search-head">
          <Icon name="search" size={22} />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une pièce, une matière…"
            aria-label="Rechercher"
          />
          <button type="button" className="icon-button" onClick={onClose} aria-label="Fermer la recherche">
            <Icon name="close" />
          </button>
        </div>
        <p className="search-hint">{query ? `${results.length} résultat${results.length > 1 ? 's' : ''}` : 'Nouveautés à découvrir'}</p>
        <div className="search-results">
          {results.map((product) => (
            <button type="button" key={product.id} className="search-result" onClick={() => onSelect(product.id)}>
              <span className="search-result-thumb" style={{ background: product.color }} />
              <span>
                <strong>{product.name}</strong>
                <small>{product.subtitle}</small>
              </span>
              <Icon name="arrow" size={18} />
            </button>
          ))}
          {results.length === 0 && <p className="empty-search">Aucune pièce ne correspond à votre recherche.</p>}
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState({ page: 'home', params: {} })
  const [cart, setCart] = useState(() => readStorage('laila-cart', []))
  const [favorites, setFavorites] = useState(() => readStorage('laila-favorites', []))
  const [cartOpen, setCartOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [order, setOrder] = useState(null)

  useEffect(() => {
    localStorage.setItem('laila-cart', JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem('laila-favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [route])

  const navigate = (page, params = {}) => {
    setRoute({ page, params })
    setCartOpen(false)
    setMenuOpen(false)
    setSearchOpen(false)
  }

  const addToCart = (product, size, quantity = 1) => {
    const key = `${product.id}-${size}`
    setCart((previous) => {
      const existing = previous.find((item) => item.key === key)
      if (existing) {
        return previous.map((item) => (item.key === key ? { ...item, quantity: item.quantity + quantity } : item))
      }
      return [...previous, { key, id: product.id, size, quantity }]
    })
    setCartOpen(true)
  }

  const updateQuantity = (key, delta) => {
    setCart((previous) =>
      previous
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (key) => setCart((previous) => previous.filter((item) => item.key !== key))

  const toggleFavorite = (id) => {
    setFavorites((previous) => (previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id]))
  }

  const cartItems = cart
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.id) }))
    .filter((item) => item.product)
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const subtotal = cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0)

  const placeOrder = (details) => {
    const items = cartItems.map((item) => ({
      name: item.product.name,
      size: item.size,
      quantity: item.quantity,
      price: item.product.price,
    }))
    setOrder({
      ...details,
      items,
      subtotal,
      number: `LAI-${Date.now().toString().slice(-6)}`,
      total: details.total ?? subtotal + (details.shipping || 0),
    })
    setCart([])
    navigate('confirmation')
  }

  const shared = { navigate, addToCart, toggleFavorite, favorites }

  let content
  if (route.page === 'catalog') {
    content = <Catalog key={route.params.category || 'Nouveautés'} {...shared} category={route.params.category || 'Nouveautés'} />
  } else if (route.page === 'product') {
    content = <ProductDetail key={route.params.id} {...shared} productId={route.params.id} />
  } else if (route.page === 'checkout') {
    content = <Checkout navigate={navigate} cartItems={cartItems} subtotal={subtotal} placeOrder={placeOrder} />
  } else if (route.page === 'confirmation') {
    content = <Checkout navigate={navigate} confirmation={order} />
  } else if (route.page === 'journal') {
    content = <Journal navigate={navigate} />
  } else if (route.page === 'legal') {
    content = <Legal type={route.params.type} navigate={navigate} />
  } else {
    content = <Home {...shared} />
  }

  return (
    <div className="site">
      <div className="announcement">
        <span>Livraison offerte dès 50 000 FCFA</span>
        <span className="announce-sep">✦</span>
        <span>Wave · Orange Money</span>
        <span className="announce-sep">✦</span>
        <span className="announce-extra">Commande sans compte</span>
      </div>
      <Header
        navigate={navigate}
        itemCount={itemCount}
        onCart={() => setCartOpen(true)}
        onSearch={() => setSearchOpen(true)}
        menuOpen={menuOpen}
        onMenu={() => setMenuOpen(!menuOpen)}
      />
      <main id="contenu">{content}</main>
      <Footer navigate={navigate} onSearch={() => setSearchOpen(true)} />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        subtotal={subtotal}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        navigate={navigate}
      />
      {searchOpen && (
        <SearchOverlay
          onClose={() => setSearchOpen(false)}
          onSelect={(id) => navigate('product', { id })}
        />
      )}
    </div>
  )
}
