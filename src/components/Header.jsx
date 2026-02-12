import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="header-left">
          <div className="logo">
            <span className="logo-cambri">Cambri</span>
            <span className="logo-verse">Verse</span>
          </div>
          <div className="search-box">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 14L11.1 11.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input type="text" placeholder="Search" />
          </div>
        </div>
        
        <nav className="header-nav">
          <div className="nav-item dropdown">
            Destination
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="nav-item dropdown">
            Test Prep
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="nav-item dropdown">
            Universities
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="nav-item dropdown">
            Finance
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="nav-item dropdown">
            Onboard
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="nav-item dropdown">
            Resources
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="nav-item">Products</div>
          <div className="nav-item">About Us</div>
        </nav>

        <div className="header-actions">
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="3" y="3" width="14" height="14" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M7 3V17M13 3V17M3 7H17M3 13H17" stroke="currentColor" strokeWidth="1.5"/>
            </svg>
          </button>
          <button className="icon-btn">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17.5 14.5833V16.6667C17.5008 16.8571 17.4639 17.0458 17.3917 17.2213C17.3195 17.3968 17.2135 17.5555 17.0801 17.6881C16.9467 17.8207 16.7886 17.9245 16.6151 17.9935C16.4416 18.0625 16.2562 18.0954 16.07 18.09C13.9294 17.8683 11.8643 17.1534 10.0417 15.9992C8.34159 14.9454 6.89224 13.5461 5.79167 11.8908C4.58333 10.0583 3.84583 7.98333 3.625 5.83333C3.61958 5.64792 3.65208 5.46333 3.72042 5.29042C3.78875 5.1175 3.89167 4.96 4.02333 4.82667C4.155 4.69333 4.3125 4.58708 4.48667 4.51458C4.66083 4.44208 4.84833 4.40458 5.0375 4.40417H7.12083C7.45417 4.40083 7.77708 4.51667 8.03333 4.73083C8.28958 4.945 8.46292 5.24333 8.52083 5.57083C8.62917 6.225 8.81667 6.86667 9.08 7.48333C9.17083 7.70833 9.19583 7.95417 9.15208 8.19292C9.10833 8.43167 8.99792 8.65417 8.83333 8.83333L7.95833 9.70833C8.95 11.4667 10.3833 12.9 12.1417 13.8917L13.0167 13.0167C13.1958 12.8521 13.4183 12.7417 13.6571 12.6979C13.8958 12.6542 14.1417 12.6792 14.3667 12.77C14.9833 13.0333 15.625 13.2208 16.2792 13.3292C16.61 13.3875 16.9108 13.5633 17.1258 13.8225C17.3408 14.0817 17.4558 14.4083 17.45 14.7417L17.5 14.5833Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="btn-primary">Login/Signup</button>
        </div>
      </div>
    </header>
  )
}

export default Header

