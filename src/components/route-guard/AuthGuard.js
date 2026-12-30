import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";
import { useGetConfigData } from "api-manage/hooks/useGetConfigData";

/**
 * Client-side route gate.
 * Authenticated routes require a token. Guest access must be explicitly
 * enabled by the calling page and by server-provided guest checkout config.
 * Backend/API authorization remains authoritative.
 */
const AuthGuard = ({ children, from, allowGuest = false }) => {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const { configData } = useSelector((state) => state.configData);
  const { refetch: refetchConfig } = useGetConfigData();

  useEffect(() => {
    let active = true;

    const verifyAccess = async () => {
      if (!router.isReady || typeof window === "undefined") return;

      let token = null;
      let guestId = null;
      try {
        token = window.localStorage.getItem("token");
        guestId = window.localStorage.getItem("guest_id");
      } catch (error) {
        // Storage unavailable: fail closed and require normal sign-in.
      }

      if (token) {
        if (active) setChecked(true);
        return;
      }

      let currentConfig = configData;
      if (allowGuest && guestId && !currentConfig) {
        try {
          const response = await refetchConfig();
          currentConfig = response?.data;
        } catch (error) {
          currentConfig = null;
        }
      }

      const guestCheckoutEnabled =
        allowGuest &&
        Boolean(guestId) &&
        Number(currentConfig?.guest_checkout_status) === 1;

      if (!active) return;
      if (guestCheckoutEnabled) {
        setChecked(true);
        return;
      }

      setChecked(false);
      router.replace({
        pathname: "/home",
        query: from ? { from } : undefined,
      });
    };

    verifyAccess();
    return () => {
      active = false;
    };
  }, [router.isReady, router, configData, allowGuest, from, refetchConfig]);

  if (!checked) return null;
  return <>{children}</>;
};

export default AuthGuard;
