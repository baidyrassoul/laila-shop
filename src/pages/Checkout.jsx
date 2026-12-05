import { useState } from 'react'
import Icon from '../components/Icons'
import Visual from '../components/Visual'
import { formatPrice } from '../data/products'
import { shop, whatsappHref } from '../config'

const FREE_SHIPPING = 50000
const STANDARD_SHIPPING = 2000
const EXPRESS_SHIPPING = 4000

export default function Checkout({ navigate, cartItems = [], subtotal = 0, placeOrder, confirmation }) {
  const [delivery, setDelivery] = useState('standard')
  const [payment, setPayment] = useState('wave')
  const [form, setForm] = useState({ email: '', firstName: '', lastName: '', phone: '', address: '', city: '' })

  if (confirmation) {
    const items = confirmation.items || []
    const deliveryLabel = confirmation.delivery === 'express' ? 'Express (sous 24 h)' : 'Standard (24–48 h)'
    const paymentLabel =
      { wave: 'Wave', orange: 'Orange Money', livraison: 'Paiement à la livraison' }[confirmation.payment] || ''
    const lines = [
      `Bonjour ${shop.name}, je confirme ma commande ${confirmation.number}.`,
      '',
      ...items.map(
        (item) => `• ${item.name} — taille ${item.size} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}`,
      ),
      '',
      `Livraison : ${deliveryLabel}${confirmation.shipping === 0 ? ' (offerte)' : ` — ${formatPrice(confirmation.shipping || 0)}`}`,
      `Paiement : ${paymentLabel}`,
      `Total : ${formatPrice(confirmation.total)}`,
      '',
      `Nom : ${confirmation.firstName} ${confirmation.lastName}`,
      `Téléphone : ${confirmation.phone}`,
      `Adresse : ${confirmation.address}, ${confirmation.city}`,
      confirmation.email ? `E-mail : ${confirmation.email}` : null,
    ].filter(Boolean)
    const whatsappLink = whatsappHref(lines.join('\n'))

    return (
      <div className="confirmation">
        <div className="confirmation-mark"><Icon name="check" size={40} /></div>
        <p className="eyebrow">Commande enregistrée</p>
        <h1>Merci, {confirmation.firstName}.</h1>
        <p>Votre commande <strong>{confirmation.number}</strong> est prête. Dernière étape : envoyez-la sur WhatsApp pour que nous la confirmions.</p>
        {confirmation.email && <p>Un récapitulatif part aussi à {confirmation.email}.</p>}
        <div className="confirmation-total">
          {confirmation.payment === 'livraison' ? 'Total à la livraison' : 'Total de la commande'} · {formatPrice(confirmation.total)}
        </div>
        <div className="confirmation-actions">
          <a className="button button-dark" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Envoyer sur WhatsApp <Icon name="whatsapp" size={18} />
          </a>
          <button type="button" className="button button-outline" onClick={() => navigate('home')}>
            Retour à la boutique <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="no-results">
        <Icon name="bag" size={32} />
        <h1>Votre panier est vide.</h1>
        <button type="button" className="button button-dark" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>Découvrir la collection</button>
      </div>
    )
  }

  const shipping = delivery === 'express' ? EXPRESS_SHIPPING : subtotal >= FREE_SHIPPING ? 0 : STANDARD_SHIPPING
  const total = subtotal + shipping

  const change = (field) => (event) => setForm({ ...form, [field]: event.target.value })
  const submit = (event) => {
    event.preventDefault()
    placeOrder({ ...form, delivery, payment, shipping, total })
  }

  return (
    <div className="checkout-page">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <button type="button" onClick={() => navigate('home')}>Accueil</button>
        <span>/</span>
        <span>Commande</span>
      </nav>
      <header className="page-hero page-hero-compact">
        <p className="eyebrow">Dernière étape</p>
        <h1>Votre commande</h1>
        <p>Commande sans compte, livraison à Dakar. Quelques informations et c'est parti.</p>
      </header>

      <form className="checkout-layout" onSubmit={submit}>
        <div className="checkout-form">
          <p className="checkout-note">Commande sans compte — aucun mot de passe requis. Nous vous confirmons par WhatsApp.</p>

          <section className="checkout-block">
            <h2><span>01</span> Vos coordonnées</h2>
            <div className="form-grid">
              <label className="field field-full">E-mail (optionnel)<input type="email" value={form.email} onChange={change('email')} placeholder="vous@exemple.com" /></label>
              <label className="field">Prénom<input required value={form.firstName} onChange={change('firstName')} placeholder="Aminata" /></label>
              <label className="field">Nom<input required value={form.lastName} onChange={change('lastName')} placeholder="Ndiaye" /></label>
              <label className="field field-full">Téléphone (WhatsApp)<input type="tel" required value={form.phone} onChange={change('phone')} placeholder="+221 77 000 00 00" /></label>
              <label className="field field-full">Adresse<input required value={form.address} onChange={change('address')} placeholder="Sacré-Cœur 3, villa 12" /></label>
              <label className="field field-full">Ville<input required value={form.city} onChange={change('city')} placeholder="Dakar" /></label>
            </div>
          </section>

          <section className="checkout-block">
            <h2><span>02</span> Livraison</h2>
            <label className={`choice ${delivery === 'standard' ? 'is-selected' : ''}`}>
              <input type="radio" name="delivery" checked={delivery === 'standard'} onChange={() => setDelivery('standard')} />
              <span><strong>Livraison Dakar &amp; environs</strong><small>24 à 48 h · {subtotal >= FREE_SHIPPING ? 'offerte' : formatPrice(STANDARD_SHIPPING)}</small></span>
              <span>{subtotal >= FREE_SHIPPING ? 'Offerte' : formatPrice(STANDARD_SHIPPING)}</span>
            </label>
            <label className={`choice ${delivery === 'express' ? 'is-selected' : ''}`}>
              <input type="radio" name="delivery" checked={delivery === 'express'} onChange={() => setDelivery('express')} />
              <span><strong>Livraison express</strong><small>Sous 24 h à Dakar</small></span>
              <span>{formatPrice(EXPRESS_SHIPPING)}</span>
            </label>
          </section>

          <section className="checkout-block">
            <h2><span>03</span> Paiement</h2>
            <label className={`choice ${payment === 'wave' ? 'is-selected' : ''}`}>
              <input type="radio" name="payment" checked={payment === 'wave'} onChange={() => setPayment('wave')} />
              <span><strong>Wave</strong><small>Paiement mobile sécurisé</small></span>
              <Icon name="check" size={18} />
            </label>
            <label className={`choice ${payment === 'orange' ? 'is-selected' : ''}`}>
              <input type="radio" name="payment" checked={payment === 'orange'} onChange={() => setPayment('orange')} />
              <span><strong>Orange Money</strong><small>Paiement mobile sécurisé</small></span>
              <Icon name="check" size={18} />
            </label>
            <label className={`choice ${payment === 'livraison' ? 'is-selected' : ''}`}>
              <input type="radio" name="payment" checked={payment === 'livraison'} onChange={() => setPayment('livraison')} />
              <span><strong>Paiement à la livraison</strong><small>En espèces à la réception</small></span>
              <Icon name="check" size={18} />
            </label>
            <p className="secure-note">Démo : aucun paiement réel n'est effectué.</p>
          </section>
        </div>

        <aside className="order-summary">
          <h2>Récapitulatif</h2>
          <div className="summary-items">
            {cartItems.map((item) => (
              <div className="summary-item" key={item.key}>
                <div className="summary-visual"><Visual product={item.product} /></div>
                <div>
                  <strong>{item.product.name}</strong>
                  <small>{item.size} · Qté {item.quantity}</small>
                </div>
                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="summary-line"><span>Sous-total</span><span>{formatPrice(subtotal)}</span></div>
          <div className="summary-line"><span>Livraison</span><span>{shipping === 0 ? 'Offerte' : formatPrice(shipping)}</span></div>
          <div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          <button type="submit" className="button button-dark button-wide">Confirmer la commande <Icon name="arrow" size={18} /></button>
          <button type="button" className="text-button" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>Continuer mes achats</button>
        </aside>
      </form>
    </div>
  )
}
