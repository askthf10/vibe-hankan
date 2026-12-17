import '../styles/HeroBanner.css'

// 버튼을 누르면 이동할 상품 목록 위치 이름
// 다음에 상품 목록을 만들 때 <section id={PRODUCT_LIST_ID}> 처럼 이 이름을 쓴다
export const PRODUCT_LIST_ID = 'product-list'

// 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 붙인다
const heroImage = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function HeroBanner() {
  function handleClick() {
    // 상품 목록이 아직 없으면 아무 일도 일어나지 않는다
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      className="hero"
      aria-label="메인 배너"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-inner">
        <h2 className="hero-title">천 원부터 채우는 내 방</h2>
        <p className="hero-desc">자취 생활잡화를 1,000~5,000원에 휴대폰으로 빠르게 골라 담아요.</p>
        <button type="button" className="hero-button" onClick={handleClick}>
          상품 보러 가기
        </button>
      </div>
    </section>
  )
}

export default HeroBanner
