
import { useEffect, useState } from "react";
import { testSupabaseConnection } from "./lib/connectionTest";

export default function SupabaseTest() {
  const [status, setStatus] = useState("Checking connection...");

  useEffect(() => {
    testSupabaseConnection()
      .then((success) => {
        setStatus(
          success
            ? "Supabase client initialized successfully!"
            : "Connection test failed. Check the VS Code terminal."
        );
      })
      .catch(() => {
        setStatus("Error loading Supabase configuration.");
      });
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>LevelUp Lab - Supabase Test</h2>
      <p>{status}</p>
    </div>
  );
}
