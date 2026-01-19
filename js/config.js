// IMPORTANT: The anon key is public by design for browser apps.
// Never use the "service_role" key on the frontend.

const SUPABASE_URL = "https://zqncprsxfqtgorrjiezl.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpxbmNwcnN4ZnF0Z29ycmppZXpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjQ3OTM2ODUsImV4cCI6MjA4MDM2OTY4NX0.BxlNQqxPPI3XnrLL-HLBRDC03JWFKIEcPFZ05xQ3GAI";

// REST base for tables:
const SUPABASE_REST = `${SUPABASE_URL}/rest/v1`;

// Common headers for Supabase REST
function supabaseHeaders() {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    "Content-Type": "application/json",
  };
}
