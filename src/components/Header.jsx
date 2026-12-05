import Icon from './Icons'

const links = [
  { label: 'Nouveautés', category: 'Nouveautés' },
  { label: 'Robes', category: 'Robes' },
  { label: 'Manteaux', category: 'Manteaux' },
  { label: 'Hauts', category: 'Hauts' },
  { label: 'Bas', category: 'Bas' },
  { label: 'Accessoires', category: 'Accessoires' },
]

export default function Header({ navigate, itemCount, onCart, onSearch, menuOpen, onMenu }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button type="button" className="icon-button menu-button" onClick={onMenu} aria-label="Ouvrir le menu">
          <Icon name={menuOpen ? 'close' : 'menu'} />
        </button>
        <nav className="nav-left" aria-label="Navigation principale">
          {links.slice(0, 3).map((link) => (
            <button type="button" key={link.label} onClick={() => navigate('catalog', { category: link.category })}>
              {link.label}
            </button>
          ))}
        </nav>
        <button type="button" className="brand" onClick={() => navigate('home')} aria-label="Laïla Shop, accueil">
          <span>Laïla</span>
          <small>SHOP</small>
        </button>
        <nav className="nav-right" aria-label="Navigation secondaire">
          {links.slice(3).map((link) => (
            <button type="button" key={link.label} onClick={() => navigate('catalog', { category: link.category })}>
              {link.label}
            </button>
          ))}
          <button type="button" onClick={() => navigate('journal')}>Journal</button>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-button" onClick={onSearch} aria-label="Rechercher">
            <Icon name="search" />
          </button>
          <button type="button" className="icon-button bag-button" onClick={onCart} aria-label={`Panier, ${itemCount} article${itemCount > 1 ? 's' : ''}`}>
            <Icon name="bag" />
            {itemCount > 0 && <span className="bag-count">{itemCount}</span>}
          </button>
        </div>
      </div>
      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <nav aria-label="Navigation mobile">
          {links.map((link) => (
            <button type="button" key={link.label} onClick={() => navigate('catalog', { category: link.category })}>
              {link.label}
              <Icon name="arrow" size={18} />
            </button>
          ))}
          <button type="button" onClick={() => navigate('journal')}>
            Journal <Icon name="arrow" size={18} />
          </button>
        </nav>
        <p>Laïla Shop — pièces choisies, en petit tirage.</p>
      </div>
    </header>
  )
}
