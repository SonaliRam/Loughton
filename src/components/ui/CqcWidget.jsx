import { useEffect, useRef } from "react";

// official CQC rating widget from the clinic's CQC provider portal
const widgetSrc =
  "https://www.cqc.org.uk/sites/all/modules/custom/cqc_widget/widget.js?data-id=1-30034020671&data-host=https://www.cqc.org.uk&type=location";

function CqcWidget({ className = "" }) {
  const containerRef = useRef(null);

  // React does not run script tags written in JSX, so the CQC script is added into this box when it appears
  useEffect(() => {
    const container = containerRef.current;
    if (!container || container.querySelector("script")) return;

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = widgetSrc;
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return <div ref={containerRef} className={className} />;
}

export default CqcWidget;
