
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { supabase } from "./lib/supabase";

function SupabaseTest() {
  const [status, setStatus] = useState("Checking connection...");
  const [details, setDetails] = useState("");

  useEffect(() => {
    async function testConnection() {
      try {
        const { error } = await supabase.auth.getSession();

        if (error) {
          throw error;
        }

        const { error: databaseError } = await supabase
          .from("profiles")
          .select("id")
          .limit(1);

        if (databaseError) {
          throw databaseError;
        }

        setStatus("Supabase connected successfully!");
        setDetails("Authentication and database are responding.");
      } catch (error) {
        setStatus("Connection test failed.");
        setDetails(error.message);
      }
    }

    testConnection();
  }, []);

  return (
    <main style={{
      fontFamily: "Arial",
      padding: "40px",
      maxWidth: "600px",
      margin: "auto"
    }}>
      <h1>LevelUp Lab</h1>
      <h2>Supabase Connection Test</h2>
      <h3>{status}</h3>
      <p>{details}</p>
    </main>
  );
}

createRoot(document.getElementById("test-root")).render(
  <SupabaseTest />
);
