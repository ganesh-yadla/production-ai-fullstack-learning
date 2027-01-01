import { useEffect, useState } from "react";
import { getHealth, type HealthResponse } from "./api/health";

type RequestState = "idle" | "loading" | "success" | "error";

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [state, setState] = useState<RequestState>("idle");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function checkHealth() {
      setState("loading");

      try {
        const response = await getHealth();
        setHealth(response);
        setState("success");
      } catch {
        setError("The API is not available.");
        setState("error");
      }
    }

    void checkHealth();
  }, []);

  return (
    <main>
      <h1>Production AI Full-Stack Learning</h1>

      <section aria-labelledby="api-status-heading">
        <h2 id="api-status-heading">API status</h2>

        {state === "idle" || state === "loading" ? <p>Checking API...</p> : null}

        {state === "success" && health ? (
          <p role="status">
            {health.service}: {health.status}
          </p>
        ) : null}

        {state === "error" ? (
          <p role="alert">{error}</p>
        ) : null}
      </section>
    </main>
  );
}

export default App;