async function fetchLogbookEntries() {
  const tbody = document.getElementById("logbookTableBody");
  tbody.innerHTML = `<tr><td colspan="8">⏳ Loading logbook entries...</td></tr>`;

  try {
    const response = await fetch('fetch_logbook.php');
    const contentType = response.headers.get("content-type");

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("Invalid response format. Not JSON.");
    }

    const result = await response.json();
    const data = result.entries;

    if (!Array.isArray(data) || data.length === 0) {
      tbody.innerHTML = `<tr><td colspan="8">📭 No logbook entries found.</td></tr>`;
      return;
    }

    const rows = data.map(entry => {
      const filePath = entry.image_path || '';
      const fileName = filePath.split('/').pop();
      const shortenedName = fileName.length > 15 ? fileName.slice(0, 12) + '...' : fileName;
      const timeIn = formatTo12Hour(entry.time_in);
      const timeOut = entry.time_out ? formatTo12Hour(entry.time_out) : '—';

      return `
        <tr>
          <td>${entry.full_name}</td>
          <td>${entry.log_date}</td>
          <td>${timeIn}</td>
          <td>${timeOut}</td>
          <td>${entry.status}</td>
          <td>${entry.purpose}</td>
          <td>
            ${filePath 
              ? `<a href="${filePath}" target="_blank" title="${fileName}">${shortenedName}</a>` 
              : '—'}
          </td>
          <td>
  <button style="
    background-color: #0B3D91;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 25px;
    cursor: pointer;
    margin: 2px;
    font-size: 14px;
    min-width: 90px;
    text-align: center;
    transition: 0.3s ease;
  " onclick='viewLogbook(${JSON.stringify({
    full_name: entry.full_name,
    position: entry.position,
    barangay: entry.barangay,
    purpose: entry.purpose,
    image_path: filePath ? `../uploads/${fileName}` : ''
  })})'>View</button>

  <button style="
    background-color: #0B3D91;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 25px;
    cursor: pointer;
    margin: 2px;
    font-size: 14px;
    min-width: 90px;
    text-align: center;
    transition: 0.3s ease;
  " onclick="approveLogbook(${entry.id})">Approve</button>

  <button style="
    background-color: #d9534f;
    color: white;
    border: none;
    padding: 8px 16px;
    border-radius: 25px;
    cursor: pointer;
    margin: 2px;
    font-size: 14px;
    min-width: 90px;
    text-align: center;
    transition: 0.3s ease;
  " onclick="rejectLogbook(${entry.id})">Reject</button>
</td>

        </tr>
      `;
    }).join("");

    tbody.innerHTML = rows;
  } catch (err) {
    console.error("Failed to load logbook entries:", err);
    tbody.innerHTML = `<tr><td colspan="8">❌ Failed to load logbook entries.</td></tr>`;
  }
}

function formatTo12Hour(timeStr) {
  const [hour, minute] = timeStr.split(':');
  const h = parseInt(hour, 10);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${minute} ${ampm}`;
}

function viewLogbook(entry) {
  const { full_name, position, barangay, purpose, image_path } = entry;
  const hasImage = image_path && image_path.trim() !== '';
  const fileName = hasImage ? image_path.split('/').pop() : null; 

  Swal.fire({
    title: `<div style="font-size: 18px; font-weight: bold; color: white;">📝 Logbook Entry</div>`,
    html: `
      <div style="font-family: 'Segoe UI', sans-serif; font-size: 14px; color: #e0e0e0; text-align: left;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 15px;">
          <tr><td style="padding: 6px;"><strong>👤 Full Name:</strong></td><td>${full_name}</td></tr>
          <tr><td style="padding: 6px;"><strong>🧷 Position:</strong></td><td>${position}</td></tr>
          <tr><td style="padding: 6px;"><strong>📍 Barangay:</strong></td><td>${barangay}</td></tr>
          <tr><td style="padding: 6px;"><strong>📌 Purpose:</strong></td><td>${purpose}</td></tr>
        </table>
        ${hasImage ? `
          <div style="text-align: center;">
            <a href="${image_path}" target="_blank">
              <img src="${image_path}"
                   alt="Documentation Image"
                   style="max-width: 100%; max-height: 220px; border-radius: 8px; object-fit: contain; box-shadow: 0 0 12px rgba(255,255,255,0.2); transition: transform 0.3s;"
                   onmouseover="this.style.transform='scale(1.02)'"
                   onmouseout="this.style.transform='scale(1)'">
            </a>
          </div>
        ` : `<p style="text-align: center; color: #aaa;">No documentation image uploaded.</p>`}
      </div>
    `,
    background: '#0b2a47',
    color: '#ffffff',
    width: 480,
    showCloseButton: true
  });
}

function approveLogbook(id) {
  Swal.fire({
    title: 'Approve this logbook?',
    text: 'A Certificate of Appearance will be sent to the user.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Yes, Approve',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#28a745'
  }).then((result) => {
    if (result.isConfirmed) {
      fetch('approve_logbook.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: `logbook_id=${encodeURIComponent(id)}`
      })
      .then(async res => {
        const text = await res.text();
        try {
          const data = JSON.parse(text);
          if (data.success) {
            Swal.fire('✅ Approved!', data.message, 'success');
            fetchLogbookEntries();
          } else {
            Swal.fire('❌ Error', data.message || 'Approval failed.', 'error');
          }
        } catch (e) {
          Swal.fire('❌ Request Failed', 'Server returned invalid JSON.', 'error');
          console.error("Response was:", text);
        }
      })
      .catch(err => {
        Swal.fire('❌ Network Error', err.message, 'error');
        console.error("Request error:", err);
      });
    }
  });
}
document.getElementById('logout_link').addEventListener('click', function (e) {
  e.preventDefault();
  Swal.fire({
    title: 'Are you sure?',
    text: "You want to logout?",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#dc3545',
    cancelButtonColor: '#6c757d',
    confirmButtonText: 'Logout'
  }).then((result) => {
    if (result.isConfirmed) {
      window.location.href = 'index.html'; // Your PHP logout handler
    }
  });
});
