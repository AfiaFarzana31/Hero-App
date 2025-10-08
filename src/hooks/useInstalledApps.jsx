// src/hooks/useInstalledApps.js
import { useState, useEffect } from "react";

export const useInstalledApps = () => {
  const [installedApps, setInstalledApps] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem("installedApps");
    if (stored) setInstalledApps(JSON.parse(stored));
  }, []);

  const installApp = (app) => {
    const updated = [...installedApps, app];
    setInstalledApps(updated);
    localStorage.setItem("installedApps", JSON.stringify(updated));
  };

  const uninstallApp = (id) => {
    const updated = installedApps.filter((a) => a.id !== id);
    setInstalledApps(updated);
    localStorage.setItem("installedApps", JSON.stringify(updated));
  };

  const isInstalled = (id) => installedApps.some((a) => a.id === id);

  return { installedApps, installApp, uninstallApp, isInstalled };
};
