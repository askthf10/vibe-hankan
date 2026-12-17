import '../styles/Home.css'
import Header from '../components/Header.jsx'
import HeroBanner from '../components/HeroBanner.jsx'
import ProductGrid from '../components/ProductGrid.jsx'

function Home() {
  return (
    <>
      <Header />
      <HeroBanner />
      <ProductGrid />
      <main className="home">
        <h1>한칸살림 준비 중</h1>
      </main>
    </>
  )
}

export default Home
