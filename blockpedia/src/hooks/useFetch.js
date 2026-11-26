import { useCallback, useEffect, useState } from "react";

/**
 * Runs an async loader function and keeps track of loading / error / data.
 * The request is cancelled if the component unmounts or the deps change.
 *
 *   const { data, loading, error, reload } = useFetch((signal) => getAll("mobs", signal), []);
 */
export function useFetch(loader, deps) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0); // changing this re-runs the request

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);

    loader(controller.signal)
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return; // request was cancelled on purpose
        setData(null);
        setError(err.message || "Failed to load data.");
        setLoading(false);
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  return { data, loading, error, reload };
}
