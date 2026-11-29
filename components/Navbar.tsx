"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top border-bottom border-secondary border-opacity-25">
      <div className="container py-1">
        <Link className="navbar-brand d-flex align-items-center fw-bold" href="/">
          <span
            className="bg-primary text-white rounded-2 d-inline-flex align-items-center justify-content-center me-2"
            style={{ width: 32, height: 32, fontSize: "0.95rem" }}
          >
            D
          </span>
          <span>DYNASTY</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div
          className={`collapse navbar-collapse justify-content-end ${
            menuOpen ? "show" : ""
          }`}
        >
          <ul className="navbar-nav align-items-lg-center gap-lg-2 my-2 my-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="#tentang">
                Tentang
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#layanan">
                Layanan
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#keunggulan">
                Keunggulan
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faq">
                FAQ
              </a>
            </li>
            <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
              <a className="btn btn-primary btn-sm px-3 fw-semibold" href="#mulai">
                Mulai Sekarang
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}