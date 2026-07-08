import './header.css'

function Header() {
  return (
    <header className="header">
      {/* Left: menu + logo */}
      <div className="header__left">
        <button className="header__icon-btn" aria-label="Menu">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M21 6H3V5h18v1zm0 5H3v1h18v-1zm0 6H3v1h18v-1z" />
          </svg>
        </button>
        <a className="header__logo" href="/">
          <svg viewBox="0 0 90 20" height="20" width="90">
            <path fill="#FF0000" d="M27.97 3.12A3.6 3.6 0 0 0 25.43.57C23.2 0 14.28 0 14.28 0S5.35 0 3.12.57A3.6 3.6 0 0 0 .57 3.12C0 5.35 0 10 0 10s0 4.65.57 6.88a3.6 3.6 0 0 0 2.55 2.55C5.35 20 14.28 20 14.28 20s8.92 0 11.15-.57a3.6 3.6 0 0 0 2.54-2.55C28.55 14.65 28.55 10 28.55 10s0-4.65-.58-6.88z" />
            <path fill="#FFF" d="M11.43 14.29 18.86 10l-7.43-4.29v8.58z" />
            <text x="32" y="15" fill="currentColor" fontSize="15" fontWeight="700" fontFamily="'Roboto', sans-serif" letterSpacing="-1">YouTube</text>
          </svg>
        </a>
      </div>

      {/* Center: search */}
      <div className="header__center">
        <div className="header__search">
          <input type="text" placeholder="Search" aria-label="Search" />
          <button className="header__search-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path fill="currentColor" d="M20.87 20.17l-5.59-5.59A6.92 6.92 0 0 0 16.8 10a7 7 0 1 0-7 7 6.92 6.92 0 0 0 4.58-1.52l5.59 5.59.9-.9zM3.8 10a6 6 0 1 1 6 6 6 6 0 0 1-6-6z" />
            </svg>
          </button>
        </div>
        <button className="header__icon-btn header__mic" aria-label="Search with your voice">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5.9a6.1 6.1 0 0 0 5.1 6v3h2v-3a6.1 6.1 0 0 0 5.1-6H17z" />
          </svg>
        </button>
      </div>

      {/* Right: actions */}
      <div className="header__right">
        <button className="header__icon-btn" aria-label="Create">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M13 11V5h-2v6H5v2h6v6h2v-6h6v-2h-6z" />
          </svg>
        </button>
        <button className="header__icon-btn" aria-label="Notifications">
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path fill="currentColor" d="M10 20h4a2 2 0 0 1-4 0zm10-2.6l-1.4-1.4V10a6.6 6.6 0 0 0-5-6.4V3a1.6 1.6 0 0 0-3.2 0v.6A6.6 6.6 0 0 0 5.4 10v6l-1.4 1.4v.6h16v-.6z" />
          </svg>
        </button>
        <button className="header__avatar" aria-label="Account">
          <img src="https://i.pravatar.cc/64?img=13" alt="Profile" />
        </button>
      </div>
    </header>
  )
}

export default Header
