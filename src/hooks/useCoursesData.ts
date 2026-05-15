import { useEffect, useState } from "react";
import { getApiResponse } from "../services/ApiService.ts";
import type { ApiResponse } from "../types/TypeApi.ts";

export const useCoursesData = () => {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getApiResponse()
      .then((res) => {
        setData(res);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
};
