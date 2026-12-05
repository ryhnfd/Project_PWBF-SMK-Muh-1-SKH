import { useEffect, useState } from "react";
import { apiGet } from "./api.js";

export default function useApi(path) {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    setState({ data: null, loading: true, error: "" });

    apiGet(path, { signal: controller.signal })
      .then((data) => {
        setState({ data, loading: false, error: "" });
      })
      .catch((error) => {
        if (error.name !== "AbortError") {
          setState({ data: null, loading: false, error: error.message });
        }
      });

    return () => controller.abort();
  }, [path]);

  return state;
}
