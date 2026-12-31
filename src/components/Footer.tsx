import CsecLogo from "./CsecLogo";

/** Slim footer for the Work, Partner, and Admin Studio pages. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row footer-row-plain">
          <p className="footer-brand">
            <CsecLogo variant="badge" size={28} />
            <span>CSEC ASTU • Deka Adi, Adama, Ethiopia</span>
          </p>
          <p className="footer-links">
            <a href="#/">Home</a>
            <span aria-hidden="true">•</span>
            <a href="#/work">Work &amp; Divisions</a>
            <span aria-hidden="true">•</span>
            <a href="#/partner">Partner</a>
            <span aria-hidden="true">•</span>
            <a href="#/admin">Admin Studio</a>
          </p>
          <p>
            Built by{" "}
            <a href="https://github.com/Kanzu11/csec-portfolio" target="_blank" rel="noreferrer">
              A2K team
            </a>{" "}
            •{" "}
            <a href="mailto:partnerships@csec-astu.org">partnerships@csec-astu.org</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
