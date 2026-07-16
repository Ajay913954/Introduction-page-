import { useState } from "react";
import Dropdown from "./Dropdown";

function MobileMenu({ open, closeMenu }) {
  const [featureOpen, setFeatureOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);

  return (
    <>
      <div
        className="overlay"
        onClick={closeMenu}
        style={{
          opacity: open ? 1 : 0,
          visibility: open ? "visible" : "hidden",
          pointerEvents: open ? "auto" : "none",
        }}
      />

      <aside
        className="mobile-menu"
        style={{
          transform: open
            ? "translateX(0)"
            : "translateX(100%)",
        }}
      >
        <img
          src="/assets/images/icon-close-menu.svg"
          alt="close-menu"
          className="close-menu"
          onClick={closeMenu}
        />

        <ul className="mobile-nav">
          <li className="mobile-nav-item">
            <button
              type="button"
              className={`mobile-nav-link ${
                featureOpen ? "link-open" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setFeatureOpen((prev) => !prev);
              }}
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

          <li className="mobile-nav-item">
            <button
              type="button"
              className={`mobile-nav-link ${
                companyOpen ? "link-open" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation();
                setCompanyOpen((prev) => !prev);
              }}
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

          <li className="mobile-nav-link">
            Careers
          </li>

          <li className="mobile-nav-link">
            About
          </li>
        </ul>

        <div className="registration mobile-registration">
          <button>Login</button>
          <button>Register</button>
        </div>
      </aside>
    </>
  );
}

export default MobileMenu;