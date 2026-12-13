import { useEffect, useState } from "react";

const MOBILE_QUERY = "(max-width: 768px)";
const TABLET_QUERY = "(min-width: 769px) and (max-width: 1024px)";
const DESKTOP_L = "(min-width: 1024px) and (max-width: 1450px)"

export function UseViewVersion() {
  const [isMobile, setIsMobile] = useState(
    window.matchMedia(MOBILE_QUERY).matches,
  );
  const [isTablet, setIsTablet] = useState(
    window.matchMedia(TABLET_QUERY).matches,
  );
  const [isDesktopLL, setisDesktopLL] = useState(
    window.matchMedia(DESKTOP_L).matches,
  );


  useEffect(() => {
    const mobileQuery = window.matchMedia(MOBILE_QUERY);
    const tabletQuery = window.matchMedia(TABLET_QUERY);
    const desktopLQuery = window.matchMedia(DESKTOP_L);
    const updateMobile = (event) => setIsMobile(event.matches);
    const updateTablet = (event) => setIsTablet(event.matches);
    const updatedesktopL = (event) => setisDesktopLL(event.matches);

    mobileQuery.addEventListener("change", updateMobile);
    tabletQuery.addEventListener("change", updateTablet);
    desktopLQuery.addEventListener("change",updatedesktopL);

    return () => {
      mobileQuery.removeEventListener("change", updateMobile);
      tabletQuery.removeEventListener("change", updateTablet);
      desktopLQuery.removeEventListener("change",updatedesktopL);
    };
  }, []);

  return [isMobile, isTablet,isDesktopLL];
}
