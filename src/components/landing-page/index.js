import { NoSsr } from "@mui/material";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import CookiesConsent from "../CookiesConsent";
import PushNotificationLayout from "../PushNotificationLayout";
import HeroSection from "./hero-section/HeroSection";
import WhyChooseUs from "./WhyChooseUs";
import ModuleSliderSection from "./ModuleSliderSection";
import BenefitsSliderSection from "./BenefitsSliderSection";
import Registration from "./Registration";
import ManageBusinessSection from "./ManageBusinessSection";
import TestimonialsSection from "./TestimonialsSection";
const AvailableZoneSection = dynamic(() =>
  import("components/landing-page/AvailableZoneSection")
);
const MapModal = dynamic(() => import("../Map/MapModal"));
 
const LandingPage = ({ configData, landingPageData }) => {
  const [location, setLocation] = useState(undefined);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setLocation(JSON.stringify(localStorage.getItem("location")));
  }, []);
  const handleClose = () => {
    const location = localStorage.getItem("location");
    const isModuleExist = localStorage.getItem("module");
    if (location) {
      isModuleExist && setOpen(false);
    } else {
    }
  };
  const router = useRouter();
  const handleOrderNow = () => {
    const location = localStorage.getItem("location");
    const zoneid = localStorage.getItem("zoneid");
    if (location && zoneid) {
      router.push("/home", undefined, { shallow: true });
    } else {
      setOpen(true);
    }
  };

  return (
    <>
      <PushNotificationLayout>
        <HeroSection
          configData={configData}
          landingPageData={landingPageData}
          handleOrderNow={handleOrderNow}
        />
        <WhyChooseUs
          landingPageData={landingPageData}
          handleOrderNow={handleOrderNow}
        />
        <ModuleSliderSection />
        <BenefitsSliderSection />
        <ManageBusinessSection handleOrderNow={handleOrderNow} />
        <TestimonialsSection landingPageData={landingPageData} />
        <Registration data={landingPageData} />
        {landingPageData?.available_zone_status === 1 &&
        landingPageData?.available_zone_list?.length > 0 ? (
          <AvailableZoneSection landingPageData={landingPageData} />
        ) : null}
        {open && (
          <MapModal
            open={open}
            handleClose={handleClose}
            disableAutoFocus
          />
        )}
        <NoSsr>
          <CookiesConsent text={configData?.cookies_text} />
        </NoSsr>
      </PushNotificationLayout>
    </>
  );
};

export default LandingPage;
