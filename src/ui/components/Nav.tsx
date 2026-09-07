"use client";
import { useState } from "react";
import styles from "./Nav.module.css";

export function Nav() {
  const [open, setOpen] = useState(false);
  return <header className={styles.nav}>
    <div className={styles.inner}>
      <a href="/" className={styles.logo} aria-label="ITK home"><span className={styles.mark}>ITK</span><span className={styles.dot}>.</span><span>digital</span></a>
      <nav className={styles.links}>
        <a href="/#work">Work</a><a href="/services">Services</a><a href="/#about">Why ITK</a><a href="/#contact">Contact</a>
      </nav>
      <a className={styles.cta} href="/#contact">Let&apos;s connect <span>↗</span></a>
      <button className={styles.menu} onClick={() => setOpen(!open)} aria-label="Toggle menu"><i/><i/></button>
    </div>
    {open && <nav className={styles.mobile}><a href="/#work" onClick={() => setOpen(false)}>Work</a><a href="/services">Services</a><a href="/#about">Why ITK</a><a href="/#contact">Contact</a></nav>}
  </header>;
}
