import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import Icon from '../components/Icons'
import { categories, products } from '../data/products'

const sizes = ['XS', 'S', 'M', 'L', 'XL', 'Unique']

export default function Catalog({ navigate, addToCart, toggleFavorite, favorites, category }) {
  const [activeCategory, setActiveCategory] = useState(category)
  const [activeSize, setActiveSize] = useState('Toutes')
  const [sort, setSort] = useState('selection')

  const visible = useMemo(() => {
    let list = activeCategory === 'Nouveautés'
      ? products.filter((product) => product.badge === 'Nouveau')
      : products.filter((product) => product.category === activeCategory)
    if (activeSize !== 'Toutes') {
      list = list.filter((product) => product.sizes.includes(activeSize))
    }
    if (sort === 'croissant') list = [...list].sort((a, b) => a.price - b.price)
    if (sort === 'decroissant') list = [...list].sort((a, b) => b.price - a.price)
    if (sort === 'nom') list = [...list].sort((a, b) => a.name.localeCompare(b.name))
    return list
  }, [activeCategory, activeSize, sort])

  return (
    <div className="catalog-page">
      <header className="page-hero">
        <p className="eyebrow">La boutique</p>
        <h1>{activeCategory === 'Nouveautés' ? 'Tout juste arrivé' : activeCategory}</h1>
        <p>Des pièces choisies une par une, produites en petite série.</p>
      </header>

      <div className="catalog-toolbar">
        <div className="filter-group" aria-label="Catégories">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={activeCategory === item ? 'is-active' : ''}
              onClick={() => setActiveCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="toolbar-right">
          <label className="select-label">
            <span>Taille</span>
            <select value={activeSize} onChange={(event) => setActiveSize(event.target.value)}>
              <option>Toutes</option>
              {sizes.map((size) => <option key={size}>{size}</option>)}
            </select>
          </label>
          <label className="select-label">
            <span>Trier par</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="selection">Notre sélection</option>
              <option value="croissant">Prix croissant</option>
              <option value="decroissant">Prix décroissant</option>
              <option value="nom">Nom</option>
            </select>
          </label>
        </div>
      </div>

      <div className="catalog-meta">
        <span>{visible.length} pièce{visible.length > 1 ? 's' : ''}</span>
        {(activeSize !== 'Toutes' || activeCategory !== category) && (
          <button type="button" className="text-button" onClick={() => { setActiveSize('Toutes'); setActiveCategory(category) }}>
            Réinitialiser <Icon name="close" size={14} />
          </button>
        )}
      </div>

      {visible.length > 0 ? (
        <div className="product-grid catalog-grid">
          {visible.map((product) => (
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
      ) : (
        <div className="no-results">
          <Icon name="search" size={30} />
          <h2>Aucune pièce dans cette taille.</h2>
          <button type="button" className="button button-dark" onClick={() => setActiveSize('Toutes')}>Voir toutes les tailles</button>
        </div>
      )}
    </div>
  )
}
