import { useEffect, useState } from "react";

export function useFetch<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await load();
        setData(response);
      } catch (e) {
        setErrorMessage("Could not load data");
      } finally {
        setIsLoading(false);
      }
    }
    loadData();
  }, [load]);

  return { data, isLoading, errorMessage };
}
