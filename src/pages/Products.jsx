import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import { products } from '../data/products'
import { ArrowUpRight } from 'lucide-react'

export default function Products() {
  return <>
    <PageHero eyebrow="Product solutions" title="Precision pharmaceutical detection and tablet processing." text="Reliable metal detectors and de-dusting systems engineered for pharmaceutical production." />
    <section className="section">
      <div className="container product-grid product-grid-large">
        {products.map((product, i) => (
          <Reveal key={product.slug} delay={i * 0.08}>
            <Link className="product-card" to={`/products/${product.slug}`}>
              <div className="product-card-top"><span>{product.accent}</span><ArrowUpRight /></div>
              <div className="product-image"><img src={product.image} alt={product.name} /></div>
              <div className="product-card-copy"><span>{product.category}</span><h3>{product.name}</h3><p>{product.summary}</p></div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  </>
}
