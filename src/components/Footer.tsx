/** Slim footer for the Work, Partner, and Admin pages. */
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row footer-row-plain">
          <p>CSEC ASTU • Adama Science and Technology University</p>
          <p>
            <a href="#/">Home</a> <span aria-hidden="true">•</span>{" "}
            <a href="#/work">Work and Divisions</a> <span aria-hidden="true">•</span>{" "}
            <a href="#/partner">Partner</a> <span aria-hidden="true">•</span>{" "}
            <a href="#/admin">Admin demo</a>
          </p>
          <p>
            Contact (Placeholder):{" "}
            <a href="mailto:partnerships@csec-astu.org">partnerships@csec-astu.org</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
