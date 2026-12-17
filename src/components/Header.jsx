import '../styles/Header.css'

// docs/brief.md 7번 GNB 기준 (관리자 메뉴는 나중에 footer 에)
const utilMenus = ['로그인', '회원가입', '마이페이지', '고객센터']
const categoryMenus = ['전체', '수납', '주방', '욕실', '문구', '베스트', '신상품', '1,000원 코너']

// 아이콘: 외부 서비스 없이 직접 그린 간단한 SVG
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M3 4h2.5l2 11h10l2-8H7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9.5" cy="19" r="1.4" fill="currentColor" />
      <circle cx="16.5" cy="19" r="1.4" fill="currentColor" />
    </svg>
  )
}

function Header() {
  // 화면이 아직 없으므로 모든 메뉴와 아이콘은 button 으로 만들어 눌러도 이동하지 않는다
  return (
    <header className="header">
      <div className="header-util">
        <ul className="header-inner util-list">
          {utilMenus.map((menu) => (
            <li key={menu}>
              <button type="button" className="util-link">
                {menu}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="header-inner header-main">
        <button type="button" className="header-logo">
          한칸살림
        </button>

        <nav className="header-gnb" aria-label="카테고리 메뉴">
          <ul className="gnb-list">
            {categoryMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="gnb-link">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-icons">
          <button type="button" className="icon-button" aria-label="검색">
            <SearchIcon />
          </button>
          <button type="button" className="icon-button" aria-label="찜 0개">
            <HeartIcon />
            <span className="icon-count">0</span>
          </button>
          <button type="button" className="icon-button" aria-label="장바구니 0개">
            <CartIcon />
            <span className="icon-count">0</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
