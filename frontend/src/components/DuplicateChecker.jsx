// ─────────────────────────────────────────
// checkDuplicate utility function
// Call this BEFORE uploading a file
//
// Usage:
//   const result = await checkDuplicate(file, token);
//   if (result.isDuplicate) { alert(result.message); return; }
// ─────────────────────────────────────────

export async function checkDuplicate(file, token) {
  try {
    const res = await fetch("/api/ai/check-duplicate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        fileName: file.name,
        fileSize: file.size,
      }),
    });

    const data = await res.json();
    return data; // { isDuplicate: true/false, message, existingFileId }
  } catch (err) {
    console.error("Duplicate check failed:", err.message);
    return { isDuplicate: false }; // fail safe → allow upload
  }
}


// ─────────────────────────────────────────
// Example usage inside your upload handler:
// ─────────────────────────────────────────

/*
import { checkDuplicate } from "./DuplicateChecker";

async function handleUpload(file, token) {
  // Step 1: Check duplicate
  const dupResult = await checkDuplicate(file, token);
  if (dupResult.isDuplicate) {
    alert(dupResult.message); // show warning
    return; // stop upload
  }

  // Step 2: Proceed with upload
  const formData = new FormData();
  formData.append("file", file);
  // ... your upload fetch call here
}
*/