import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { useSelector } from "react-redux";

/**
 * Client-side route gate.
 * Authenticated routes require a token. Guest access must be opted into by
 * the calling page and enabled by the server-provided guest checkout setting.
 * API/backend authorization remains authoritative.
 */
const AuthGuard = ({ children, from, allowGuest = false }) => {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const { configData } = useSelector((state) => state.configData);

  useEffect(() => {
    if (!router.isReady || typeof window === "undefined") return;

    let token = null;
    let guestId = null;
    try {
      token = window.localStorage.getItem("token");
      guestId = window.localStorage.getItem("guest_id");
    } catch (error) {
      // Storage unavailable: fail closed and require a normal sign-in.
    }

    const isAuthenticated = Boolean(token);
    const guestCheckoutEnabled =
      allowGuest &&
      Boolean(guestId) &&
      Number(configData?.guest_checkout_status) === 1;

    if (isAuthenticated || guestCheckoutEnabled) {
      setChecked(true);
      return;
    }

    setChecked(false);
    router.replace({
      pathname: "/home",
      query: from ? { from } : undefined,
    });
  }, [router.isReady, router, configData, allowGuest, from]);

  if (!checked) return null;
  return <>{children}</>;
};

export default AuthGuard;
