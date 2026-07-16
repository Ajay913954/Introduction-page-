import { useState, useEffect } from "react";
import Dropdown from "./Dropdown";
import MobileMenu from "./MobileMenu";

function Navbar() {
  const [featureOpen, setFeatureOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const closeDropdowns = () => {
      setFeatureOpen(false);
      setCompanyOpen(false);
    };

    document.addEventListener("click", closeDropdowns);

    return () => {
      document.removeEventListener("click", closeDropdowns);
    };
  }, []);

  const toggleFeatures = (e) => {
    e.stopPropagation();
    setFeatureOpen((prev) => !prev);
    setCompanyOpen(false);
  };

  const toggleCompany = (e) => {
    e.stopPropagation();
    setCompanyOpen((prev) => !prev);
    setFeatureOpen(false);
  };

  return (
    <>
      <header>
        <nav className="navbar">
          <div className="nav-left">
            <img
              src="/assets/images/logo.svg"
              alt="snap's logo"
              className="logo"
            />

            <ul className="nav-links">
              <li className="nav-link-container">
                <button
                  type="button"
                  className={`nav-link ${featureOpen ? "link-open" : ""}`}
                  onClick={toggleFeatures}
                >
                  <span>Features</span>

                  <img
                    src={
                      featureOpen
                        ? "/assets/images/icon-arrow-up.svg"
                        : "/assets/images/icon-arrow-down.svg"
                    }
                    alt="arrow"
                  />
                </button>

                <Dropdown
                  type="features"
                  open={featureOpen}
                />
              </li>

              <li className="nav-link-container">
                <button
                  type="button"
                  className={`nav-link ${companyOpen ? "link-open" : ""}`}
                  onClick={toggleCompany}
                >
                  <span>Company</span>

                  <img
                    src={
                      companyOpen
                        ? "/assets/images/icon-arrow-up.svg"
                        : "/assets/images/icon-arrow-down.svg"
                    }
                    alt="arrow"
                  />
                </button>

                <Dropdown
                  type="company"
                  open={companyOpen}
                />
              </li>

              <li className="nav-link">
                Careers
              </li>

              <li className="nav-link">
                About
              </li>
            </ul>
          </div>

          <div className="registration">
            <button>Login</button>
            <button>Register</button>
          </div>

          {/* Mobile Menu Icon */}
          {!mobileOpen && (
            <img
              src="/assets/images/icon-menu.svg"
              alt="open-menu"
              className="open-menu"
              onClick={() => setMobileOpen(true)}
            />
          )}
        </nav>
      </header>

      <MobileMenu
        open={mobileOpen}
        closeMenu={() => setMobileOpen(false)}
      />
    </>
  );
}

export default Navbar;