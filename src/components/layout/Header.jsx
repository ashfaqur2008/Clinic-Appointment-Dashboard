import CrashTest from '../error/CrashTest.jsx';

/**
 * Sticky app header — logo, brand, subtitle and the Crash Test button.
 */
const Header = () => (
  <header className="header">
    <div className="header__inner">
      <div className="header__brand">
        <span className="header__logo">M</span>
        <span className="header__name">MediCare Clinic</span>
        <span className="header__subtitle">Front Desk Dashboard</span>
      </div>
      <CrashTest />
    </div>
  </header>
);

export default Header;
