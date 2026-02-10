import { useCallback, useEffect, useState } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const isClient = typeof window !== "undefined";

  const readValue = useCallback((): T => {
    if (!isClient) return initialValue;
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch (error) {
      console.error("Failed to read localStorage key", key, error);
      return initialValue;
    }
  }, [initialValue, isClient, key]);

  const [value, setValue] = useState<T>(readValue);

  useEffect(() => {
    if (!isClient) return;

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== key) return;
      setValue(event.newValue ? (JSON.parse(event.newValue) as T) : initialValue);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [initialValue, isClient, key]);

  useEffect(() => {
    if (!isClient) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to write localStorage key", key, error);
    }
  }, [isClient, key, value]);

  return [value, setValue] as const;
}
