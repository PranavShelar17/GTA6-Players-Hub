"use client";

import { useEffect, useState } from "react";
import { getBackendHealth, HealthData } from "@/lib/api";

export type ConnectionStatus = "loading" | "connected" | "disconnected";

export function useBackendHealth() {
  const [status, setStatus] = useState<ConnectionStatus>("loading");
  const [healthData, setHealthData] = useState<HealthData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const checkStatus = async (): Promise<boolean> => {
    const res = await getBackendHealth();
    if (res.success && res.data) {
      setStatus("connected");
      setHealthData(res.data);
      setErrorMessage(null);
      return true;
    } else {
      setStatus("disconnected");
      setErrorMessage(res.error?.message || "Backend offline");
      return res.error?.code !== "STANDALONE_MODE";
    }
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    checkStatus().then((shouldPoll) => {
      if (shouldPoll) {
        interval = setInterval(checkStatus, 30000);
      }
    });
    return () => {
      if (interval) clearInterval(interval);
    };
  }, []);

  return {
    status,
    healthData,
    errorMessage,
    refetch: checkStatus,
  };
}
