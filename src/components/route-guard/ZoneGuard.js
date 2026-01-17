import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import GetLocationAlert from "../GetLocationAlert";

const ZoneGuard = (props) => {
  const { children } = props;
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [hasLocation, setHasLocation] = useState(false);

  const checkLocation = () => {
    if (typeof window === "undefined") return;
    const location = localStorage.getItem("location");
    const zoneid = localStorage.getItem("zoneid");
    setHasLocation(Boolean(location && zoneid));
  };
  useEffect(
    () => {
      if (!router.isReady) return;
      checkLocation();
      setChecked(true);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [router.isReady]
  );

  if (!checked) {
    return null;
  }

  if (!hasLocation) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <GetLocationAlert onLocationSet={checkLocation} />
      </div>
    );
  }

  // If got here, it means that the redirect did not occur, and that tells us that the user is
  // authenticated / authorized.

  return <>{children}</>;
};

export default ZoneGuard;
