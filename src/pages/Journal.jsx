import Visual from '../components/Visual'
import Icon from '../components/Icons'
import { products } from '../data/products'
import { shop, whatsappHref } from '../config'

export default function Journal({ navigate }) {
  const looks = [products[0], products[2], products[6]]
  const sizeGuide = [
    ['XS', '34', '80–84', '62–66'],
    ['S', '36', '84–88', '66–70'],
    ['M', '38', '88–92', '70–74'],
    ['L', '40', '92–98', '74–80'],
    ['XL', '42', '98–104', '80–86'],
  ]

  return (
    <div className="journal-page">
      <header className="page-hero">
        <p className="eyebrow">Le journal</p>
        <h1>Des histoires à porter.</h1>
        <p>Coulisses, conseils et petites attentions pour faire durer vos pièces.</p>
      </header>

      <section className="journal-feature">
        <div className="journal-feature-visual"><Visual product={products[1]} view="front" /></div>
        <div className="journal-feature-text">
          <p className="eyebrow">Notre histoire</p>
          <h2>Laïla, ou l'idée d'une garde-robe qui vous ressemble.</h2>
          <p>Tout a commencé à Dakar, par une envie simple : retrouver le plaisir d'ouvrir son armoire et de choisir une pièce avec soin. Pas plus de vingt, mais les bonnes.</p>
          <p>Nous travaillons avec des ateliers locaux qui prennent le temps de couper, d'ajuster et de finir. Nos séries sont courtes, nos matières choisies, et chaque détail a une raison d'être.</p>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <p className="eyebrow">Lookbook</p>
          <h2>Automne · Hiver 2026</h2>
        </div>
        <div className="lookbook">
          {looks.map((product, index) => (
            <div className={`look look-${index}`} key={product.id}>
              <Visual product={product} view="front" />
              <span>{product.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section journal-info">
        <div>
          <p className="eyebrow">Guide des tailles</p>
          <h2>Trouver la bonne taille.</h2>
          <p>Les mesures sont données en centimètres. En cas de doute entre deux tailles, choisissez la plus grande pour une coupe plus fluide.</p>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Taille</th><th>FR</th><th>Poitrine</th><th>Taille</th></tr></thead>
              <tbody>
                {sizeGuide.map((row) => (
                  <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="info-cards">
          <div><Icon name="truck" size={24} /><h3>Livraison</h3><p>Expédition sous 24 à 48 h à Dakar. Offerte dès 50 000 FCFA d'achat, sinon 2 000 FCFA. Suivi par WhatsApp.</p></div>
          <div><Icon name="return" size={24} /><h3>Retours</h3><p>14 jours après réception. Écrivez-nous, nous organisons le retour sans formalité.</p></div>
          <div><Icon name="heart" size={24} /><h3>Entretien</h3><p>Privilégiez le lavage à la main et le séchage à plat. Vos pièces vous remercieront.</p></div>
          <div>
            <Icon name="pin" size={24} />
            <h3>Contact</h3>
            <p>Une question sur une pièce ? Écrivez-nous à {shop.email} ou sur WhatsApp.</p>
            <button
              type="button"
              className="text-button"
              onClick={() => window.open(whatsappHref(`Bonjour ${shop.name}, j'ai une question sur une pièce.`), '_blank', 'noopener')}
            >
              Écrire sur WhatsApp <Icon name="whatsapp" size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="journal-cta">
        <h2>Prêt à trouver votre pièce ?</h2>
        <button type="button" className="button button-light" onClick={() => navigate('catalog', { category: 'Nouveautés' })}>
          Voir la collection <Icon name="arrow" size={18} />
        </button>
      </section>
    </div>
  )
}

const legalPages = {
  cgv: {
    short: 'CGV',
    title: 'Conditions générales de vente',
    intro: 'Ces conditions s’appliquent à toutes les commandes passées sur Laïla Shop.',
    sections: [
      ['Objet', 'Laïla Shop propose des pièces de mode en petite série, vendues en ligne depuis Dakar (Sénégal). Passer commande vaut acceptation des présentes conditions.'],
      ['Produits et prix', 'Les prix sont indiqués en francs CFA, taxes incluses. Les couleurs et les détails des pièces sont présentés avec soin, mais peuvent légèrement varier selon l’affichage et les tirages.'],
      ['Commande', 'La commande se fait sans compte. Le prénom, le nom, le téléphone WhatsApp et l’adresse de livraison sont nécessaires ; l’adresse e-mail est facultative. Une confirmation est envoyée par WhatsApp.'],
      ['Livraison', 'La livraison à Dakar et environs est assurée sous 24 à 48 h. Elle coûte 2 000 FCFA, ou 4 000 FCFA en express, et est offerte dès 50 000 FCFA d’achat.'],
      ['Paiement', 'Le paiement peut être effectué via Wave, Orange Money ou à la livraison. Dans cette version de démonstration, aucun paiement réel n’est effectué.'],
      ['Retours et remboursements', 'Vous disposez de 14 jours après réception pour signaler un retour. La pièce doit être retournée dans son état d’origine. Écrivez-nous à bonjour@lailashop.sn pour organiser le retour.'],
      ['Contact', 'Laïla Shop — Dakar, Sénégal. Questions sur une commande : bonjour@lailashop.sn.'],
    ],
  },
  mentions: {
    short: 'Mentions légales',
    title: 'Mentions légales',
    intro: 'Informations relatives à l’éditeur et au fonctionnement du site.',
    sections: [
      ['Éditeur du site', `Laïla Shop, ${shop.city}. Contact : ${shop.email} · WhatsApp ${shop.whatsappDisplay}. Immatriculation (NINEA/RCCM) en cours ; adresse postale complète à renseigner avant la mise en ligne définitive.`],
      ['Hébergement', 'Le site est hébergé par Vercel Inc. (San Francisco, États-Unis).'],
      ['Contenus', 'Les textes, illustrations, visuels et éléments de marque de Laïla Shop sont protégés. Toute reproduction sans autorisation est interdite.'],
      ['Liens externes', 'Le site peut renvoyer vers des services tiers. Laïla Shop n’est pas responsable de leur contenu ni de leurs pratiques.'],
      ['Responsabilité', 'Les informations présentées sont mises à jour avec soin. Laïla Shop ne peut garantir l’absence d’erreur ni d’interruption temporaire du service.'],
    ],
  },
  confidentialite: {
    short: 'Confidentialité',
    title: 'Politique de confidentialité',
    intro: 'Ce que Laïla Shop collecte, pourquoi et pendant combien de temps.',
    sections: [
      ['Données collectées', 'Le panier et les favoris sont conservés dans votre navigateur (localStorage). Lors d’une commande, nous collectons le prénom, le nom, le téléphone, l’adresse et, si vous le souhaitez, votre adresse e-mail.'],
      ['Finalités', 'Ces données servent uniquement à préparer, confirmer et livrer votre commande, ainsi qu’à répondre à vos demandes par WhatsApp ou e-mail.'],
      ['Conservation', 'Les données de commande sont conservées le temps nécessaire à la gestion de la commande et au suivi après-vente. Le panier et les favoris restent dans votre navigateur jusqu’à ce que vous les effaciez.'],
      ['Partage', 'Les informations ne sont pas revendues. Elles peuvent être transmises au prestataire de livraison uniquement pour l’exécution de la commande.'],
      ['Polices et technologies tierces', 'Les polices Cormorant Garamond et DM Sans sont chargées depuis Google Fonts, qui peut recevoir une requête lors de votre visite. Aucun outil de mesure d’audience n’est intégré pour le moment.'],
      ['Vos droits', 'Vous pouvez demander l’accès, la correction ou la suppression de vos données en écrivant à bonjour@lailashop.sn.'],
      ['Mise à jour', 'Dernière mise à jour : 5 décembre 2026. Toute modification sera publiée sur cette page.'],
    ],
  },
}

export function Legal({ type, navigate }) {
  const page = legalPages[type] || legalPages.cgv

  return (
    <div className="legal-page">
      <nav className="breadcrumb" aria-label="Fil d'Ariane">
        <button type="button" onClick={() => navigate('home')}>Accueil</button>
        <span>/</span>
        <span>{page.title}</span>
      </nav>
      <header className="page-hero page-hero-compact">
        <p className="eyebrow">Informations</p>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </header>
      <nav className="legal-tabs" aria-label="Documents légaux">
        {Object.entries(legalPages).map(([key, item]) => (
          <button
            type="button"
            key={key}
            className={key === type ? 'is-active' : ''}
            onClick={() => navigate('legal', { type: key })}
          >
            {item.short}
          </button>
        ))}
      </nav>
      <div className="legal-content">
        {page.sections.map(([title, text]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
