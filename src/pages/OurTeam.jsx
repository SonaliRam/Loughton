import { useSearchParams } from "react-router-dom";
import { teamDoctors } from "../data/team";
import TeamDoctors from "../components/sections/TeamDoctors";
import TeamIntro from "../components/sections/TeamIntro";
import ServiceCta from "../components/sections/ServiceCta";
function OurTeam() {
  const [searchParams] = useSearchParams();
  const doctorId = searchParams.get("doctor");
  const doctorIndex = teamDoctors.items.findIndex(({ id }) => id === doctorId);
  return (
    <>
      <TeamIntro />
      <TeamDoctors key={doctorIndex} doctorIndex={doctorIndex} />
      <ServiceCta />
    </>
  );
}

export default OurTeam;
