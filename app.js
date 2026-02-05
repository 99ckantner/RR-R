const API_BASE = "https://3dq0raasff.execute-api.us-east-1.amazonaws.com";

async function submitJob() {
  const result = document.getElementById("result");
  result.textContent = "Submitting job...";

  const fileInput = document.getElementById("fileInput");
  const file = fileInput.files[0];

  const payload = {
    fullName: document.getElementById("fullName").value,
    contact: document.getElementById("contact").value,
    address: document.getElementById("address").value,
    damageType: document.getElementById("damageType").value,
    notes: document.getElementById("notes").value,
    demoFilename: file ? file.name : "nofile.txt"
  };

  try {
    // 1) Create job
    const res = await fetch(`${API_BASE}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (!res.ok) throw data;

    // 2) Upload file if present
    if (file && data.upload?.presignedPutUrl) {
      result.textContent = "Uploading file...";

      await fetch(data.upload.presignedPutUrl, {
        method: "PUT",
        headers: { "Content-Type": "application/octet-stream" },
        body: file
      });
    }

    result.textContent =
      "SUCCESS!\n\n" +
      "Job ID:\n" + data.jobID + "\n\n" +
      "File uploaded:\n" + (file ? "Yes" : "No");

  } catch (err) {
    console.error(err);
    result.textContent = "ERROR:\n" + JSON.stringify(err, null, 2);
  }
}
