import CqcWidget from "../ui/CqcWidget";

// CQC registration block on the About page, shows the official CQC widget
function AboutCqc() {
  return (
    <section aria-labelledby="cqc-heading" className="section-space">
      <div className="page-width-small grid items-center gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <p className="label">Regulated care</p>
          <h2 id="cqc-heading" className="mt-4">Registered with the Care Quality Commission</h2>
          <p className="text-lead mt-6">
            Loughton Private GP is registered with the Care Quality Commission (CQC), the independent regulator of health and social care in England.
          </p>
        </div>
        <CqcWidget className="w-full max-w-[22rem] md:justify-self-end" />
      </div>
    </section>
  );
}

export default AboutCqc;
