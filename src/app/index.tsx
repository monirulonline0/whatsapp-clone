import { Redirect } from "expo-router";
import { useEffect, useState } from "react";
import Loader from "../components/shared/Loader";

export default function Index() {
  // Pore ekhane Firebase auth state check hobe
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  useEffect(() => {
    // Fake check
    const checkLogin = setTimeout(() => {
      setIsLoggedIn(false); // Ekhon false rakhchi jate splash/welcome e jay
    }, 1000);

    return () => clearTimeout(checkLogin);
  }, []);

  if (isLoggedIn === null) {
    return <Loader />;
  }

  // Jodi logged in thake tobe main app-e pathabe, naile splash screen-e
  if (isLoggedIn) {
    return <Redirect href="/(auth)/splash" />;
  } else {
    return <Redirect href="/(main)/(tabs)" />;
  }
}
