// Keep the existing exports and anchors for pages linking to this section.
export default function EndOfYearSpecial() {
  return (
    <section
      lang="en"
      aria-labelledby="year-end-special-title"
      aria-describedby="trust-deed-risk"
      className="mt-12 rounded-card border border-gold/40 bg-navy p-6 text-white shadow-soft sm:p-8"
    >
      <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
        For private investors
      </p>
      <h2 id="year-end-special-title" className="mt-3 text-[26px] font-semibold tracking-tight sm:text-[32px]">
        Before funding a California trust deed
      </h2>
      <p className="mt-2 max-w-3xl text-[16px] leading-relaxed text-white/90">
        Review the valuation, title report, lien position and repayment plan for each loan.
        Consider how a default, delays and foreclosure expenses could affect your recovery.
      </p>
      <p id="trust-deed-risk" className="mt-4 max-w-3xl text-[16px] font-semibold leading-relaxed text-white">
        Investments in trust deeds secured by one or more interests in real property are subject to risk of loss.
      </p>
      <a
        href="https://www.dre.ca.gov/files/pdf/re35.pdf"
        className="mt-4 inline-block rounded py-2 text-[15px] font-medium text-gold-soft underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        California Department of Real Estate investor guide (PDF)
      </a>
    </section>
  );
}

export function EndOfYearSpecialTerms() {
  return (
    <div lang="en" className="mx-auto max-w-engine px-5 pb-10 sm:px-8">
      <p id="year-end-special-terms" tabIndex={-1} className="scroll-mt-24 border-t border-hairline pt-4 text-[14px] leading-relaxed text-navy-muted">
        This information is educational. Loan terms and investor eligibility depend on the individual
        transaction and its documents. You could lose principal and interest.
      </p>
    </div>
  );
}
