import ProductVisual from './ProductVisual'

export default function Visual({ product, view = 'front', className = '' }) {
  return <ProductVisual product={product} view={view} className={className} />
}
