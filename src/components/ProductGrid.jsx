import '../styles/ProductGrid.css'
import products from '../data/products.js'
import { PRODUCT_LIST_ID } from './HeroBanner.jsx'

// 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 붙인다
const imageBase = `${import.meta.env.BASE_URL}images/temp/`

function ProductGrid() {
  return (
    <section id={PRODUCT_LIST_ID} className="product-section" aria-labelledby="best-title">
      <div className="product-inner">
        <h2 id="best-title" className="product-section-title">베스트</h2>
        <ul className="product-grid">
          {products.map((product) => (
            <li key={product.id} className="product-card">
              <img
                className="product-image"
                src={imageBase + product.image}
                alt={product.name}
              />
              <p className="product-name">{product.name}</p>
              <p className="product-price">{product.price.toLocaleString('ko-KR')}원</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default ProductGrid
