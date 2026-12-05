import { useState } from 'react'
import Icon from './Icons'
import { shop, whatsappHref } from '../config'

export default function Footer({ navigate, onSearch }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (email.includes('@')) setSent(true)
  }

  return (
    <footer className="site-footer">
      <div className="newsletter">
        <div>
          <p className="eyebrow">La lettre Laïla</p>
          <h2>Un mot doux, de temps en temps.</h2>
          <p className="newsletter-copy">Nouveautés, coulisses et conseils de style, depuis Dakar. Pas de bruit, juste l'essentiel.</p>
        </div>
        {sent ? (
          <p className="newsletter-thanks"><Icon name="check" /> Merci, votre inscription est enregistrée.</p>
        ) : (
          <form onSubmit={submit} className="newsletter-form">
            <label htmlFor="newsletter-email" className="sr-only">Votre adresse e-mail</label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Votre adresse e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit">S'inscrire <Icon name="arrow" size={18} /></button>
          </form>
        )}
      </div>
      <div className="footer-grid">
        <div className="footer-brand">
          <button type="button" className="brand brand-footer" onClick={() => navigate('home')}>
            <span>Laïla</span>
            <small>SHOP</small>
          </button>
          <p>Une garde-robe pensée comme un journal : des pièces choisies pour durer, portées longtemps.</p>
          <div className="socials">
            <button type="button" onClick={onSearch} aria-label="Rechercher"><Icon name="instagram" /></button>
            <button type="button" onClick={() => navigate('journal')} aria-label="Journal"><Icon name="star" /></button>
            <button
              type="button"
              aria-label="WhatsApp"
              onClick={() => window.open(whatsappHref(`Bonjour ${shop.name}, j'ai une question.`), '_blank', 'noopener')}
            >
              <Icon name="whatsapp" />
            </button>
          </div>
        </div>
        <div>
          <h3>Boutique</h3>
          <button type="button" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>Nouveautés</button>
          <button type="button" onClick={() => navigate('catalog', { category: 'Robes' })}>Robes</button>
          <button type="button" onClick={() => navigate('catalog', { category: 'Manteaux' })}>Manteaux</button>
          <button type="button" onClick={() => navigate('catalog', { category: 'Accessoires' })}>Accessoires</button>
        </div>
        <div>
          <h3>Service</h3>
          <button type="button" onClick={() => navigate('journal')}>Guide des tailles</button>
          <button type="button" onClick={() => navigate('journal')}>Livraison & retours</button>
          <button type="button" onClick={() => navigate('journal')}>Entretien des pièces</button>
          <button
            type="button"
            onClick={() => window.open(whatsappHref(`Bonjour ${shop.name}, j'ai une question sur une pièce.`), '_blank', 'noopener')}
          >
            Nous contacter sur WhatsApp
          </button>
        </div>
        <div>
          <h3>La maison</h3>
          <button type="button" onClick={() => navigate('journal')}>Notre histoire</button>
          <button type="button" onClick={() => navigate('journal')}>Journal</button>
          <p className="footer-address"><Icon name="pin" size={16} /> {shop.city}</p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Laïla Shop</span>
        <div className="footer-legal">
          <button type="button" onClick={() => navigate('legal', { type: 'cgv' })}>CGV</button>
          <button type="button" onClick={() => navigate('legal', { type: 'mentions' })}>Mentions légales</button>
          <button type="button" onClick={() => navigate('legal', { type: 'confidentialite' })}>Confidentialité</button>
        </div>
        <span>Wave · Orange Money · Paiement à la livraison</span>
        <span>Fait avec soin à Dakar</span>
      </div>
    </footer>
  )
}
