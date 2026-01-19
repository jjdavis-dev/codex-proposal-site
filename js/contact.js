const form = document.getElementById("leadForm");
const alertEl = document.getElementById("formAlert");
const submitBtn = document.getElementById("submitBtn");

function showAlert(message, type = "info") {
  alertEl.className = `alert alert-${type}`;
  alertEl.textContent = message; // safe DOM update
  alertEl.classList.remove("d-none");
}

function hideAlert() {
  alertEl.classList.add("d-none");
  alertEl.textContent = "";
}

function setBusy(isBusy) {
  submitBtn.disabled = isBusy;
  submitBtn.textContent = isBusy ? "Submitting..." : "Submit Request";
}

async function submitLead(payload) {
  // return=representation gives you inserted row back (handy for debugging)
  const url = `${SUPABASE_REST}/contact_requests`;

  const res = await fetch(url, {
    method: "POST",
    headers: supabaseHeaders(),

    body: JSON.stringify(payload),
  });

  return res;
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  hideAlert();
  setBusy(true);

  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!fullName || !email || !message) {
    showAlert("Please complete all fields.", "warning");
    setBusy(false);
    return;
  }

  const payload = {
    full_name: fullName,
    email,
    message,
  };

  try {
    const res = await submitLead(payload);

    if (!res.ok) {
      const text = await res.text();
      console.error("Lead insert failed:", text);

      // Friendly student-friendly error message:
      showAlert(
        "❌ Submission failed. Most common cause is Row Level Security (RLS) policy not allowing inserts.",
        "danger"
      );
      setBusy(false);
      return;
    }

    // Success
    showAlert("✅ Thanks! We received your request. We'll follow up soon.", "success");
    form.reset();
  } catch (err) {
    console.error(err);
    showAlert("Unexpected error submitting request. Check console.", "danger");
  } finally {
    setBusy(false);
  }
});
