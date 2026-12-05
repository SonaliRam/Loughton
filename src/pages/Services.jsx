import Reviews from "../components/sections/Reviews";
import ServiceBloodTests from "../components/sections/ServiceBloodTests";
import ServiceHealthChecks from "../components/sections/ServiceHealthChecks";
import ServiceCta from "../components/sections/ServiceCta";
import ServicesBanner from "../components/sections/ServicesBanner";
import ServiceSplit from "../components/sections/ServiceSplit";
import ServiceSquare from "../components/sections/ServiceSquare";
import ServiceTeleconsultations from "../components/sections/ServiceTeleconsultations";
import ServiceTicker from "../components/sections/ServiceTicker";
import ServiceWomensHealth from "../components/sections/ServiceWomensHealth";
import {
  childHealth,
  diagnostics,
  homeVisits,
  jointInjections,
  serviceSplits,
} from "../data/servicePage";
// pick a split service by its id, so the page order is clear in one place
const getSplit = (id) => serviceSplits.find((service) => service.id === id);

function Services() {
  return (
    <>
      <ServicesBanner />
      <ServiceTicker />
      <ServiceSplit service={getSplit("gp-consultations")} />
      <ServiceSplit service={getSplit("preventive-health-checks")} />
      <ServiceHealthChecks />
      <ServiceBloodTests />
      <ServiceSquare service={diagnostics} />
      <ServiceTeleconsultations />
      <ServiceSplit service={getSplit("weight-management")} />
      <ServiceWomensHealth />
      <ServiceSplit service={childHealth} />
      <ServiceSplit service={jointInjections} />
      <ServiceWomensHealth service={homeVisits} />
      <Reviews />
      <ServiceCta />
    </>
  );
}

export default Services;
