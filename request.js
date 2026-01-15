async function loadDocumentRequests() {
  try {
    const response = await fetch('fetch_document_requests.php');
    const result = await response.json();

    const tbody = document.getElementById('approvedLogsTableBody');
    tbody.innerHTML = '';

    if (result.status === 'success') {
      result.data.forEach(request => {
        const shortDescription = request.description.split(' ').slice(0, 2).join(' ') + '...';
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${request.full_name}</td>
          <td>${request.document_type}</td>
          <td title="${request.description}">${shortDescription}</td>
          <td>${request.date_needed}</td>
          <td>${request.purpose}</td>
          <td>Pending</td>
          <td>
            <button onclick="viewRequest(${request.id})">View</button>
            <button onclick="deleteRequest(${request.id})">Delete</button>
            <button onclick="replyRequest(${request.id})">Reply</button>
          </td>
        `;
        tbody.appendChild(row);
      });
    } else {
      tbody.innerHTML = '<tr><td colspan="7">No document requests found.</td></tr>';
    }
  } catch (error) {
    console.error('Error fetching requests:', error);
  }
}

async function replyRequest(requestId) {
  try {
    // Step 1: Fetch the user's email
    const response = await fetch(`get_request_email.php?id=${requestId}`);
    const result = await response.json();

    if (result.status === 'success') {
      const userEmail = result.email;

      // Step 2: SweetAlert Form for message + optional file
      const { value: formValues } = await Swal.fire({
        title: 'Reply to Request',
        html: `
          <textarea id="replyMessage" placeholder="Type your message..."></textarea>
          <input id="replyFile" type="file">
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'Send Reply',
        cancelButtonText: 'Cancel',
        preConfirm: () => {
          return {
            message: document.getElementById('replyMessage').value,
            file: document.getElementById('replyFile').files[0]
          };
        }
      });

      // Step 3: If admin clicked Send
      if (formValues) {
        const formData = new FormData();
        formData.append('id', requestId);
        formData.append('email', userEmail);
        formData.append('message', formValues.message);

        if (formValues.file) {
          formData.append('attachment', formValues.file);
        }

        // Step 4: Send reply email using PHP Mailer
        const sendResponse = await fetch('send_reply_email.php', {
          method: 'POST',
          body: formData
        });

        const sendResult = await sendResponse.json();

        if (sendResult.success) {
          // ✅ Step 5: Delete from database (document_requests table)
          await fetch(`delete_request.php?id=${requestId}`);

          // ✅ Step 6: Remove row from frontend table
          const row = document.querySelector(`button[onclick="replyRequest(${requestId})"]`).closest('tr');
          if (row) row.remove();

          Swal.fire({
            icon: 'success',
            title: '✅ Reply Sent!',
            text: sendResult.message
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: '❌ Send Failed',
            text: sendResult.message
          });
        }
      }
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Could not fetch user email.'
      });
    }
  } catch (error) {
    console.error('Error:', error);
    Swal.fire({
      icon: 'error',
      title: 'Unexpected Error',
      text: 'An unexpected error occurred. Please try again.'
    });
  }
}

async function deleteRequest(requestId) {
  const confirm = await Swal.fire({
    title: 'Are you sure?',
    text: 'Do you want to permanently delete this document request?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'Cancel'
  });

  if (confirm.isConfirmed) {
    try {
      const response = await fetch(`delete_request.php?id=${requestId}`);
      const result = await response.json();

      if (result.status === 'success') {
        // ✅ Remove from frontend table
        const row = document.querySelector(`button[onclick="deleteRequest(${requestId})"]`).closest('tr');
        if (row) row.remove();

        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: result.message
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Delete Failed',
          text: result.message
        });
      }
    } catch (error) {
      console.error('Delete Error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Unexpected Error',
        text: 'Something went wrong while deleting.'
      });
    }
  }
}

async function viewRequest(requestId) {
  try {
    const response = await fetch(`get_request_details.php?id=${requestId}`);
    const result = await response.json();

    if (result.status === 'success') {
      const request = result.data;

      Swal.fire({
        title: '📑 Document Request Details',
        html: `
          <div>
            <div>
              <strong>Full Name:</strong><br>
              ${request.full_name}
            </div>
            <div>
              <strong>Document Type:</strong><br>
              ${request.document_type}${request.other_document ? ` (${request.other_document})` : ''}
            </div>
            <div>
              <strong>Description:</strong><br>
              ${request.description}
            </div>
            <div>
              <strong>Date Needed:</strong><br>
              ${request.date_needed}
            </div>
            <div>
              <strong>Purpose:</strong><br>
              ${request.purpose}
            </div>
          </div>
        `,
        confirmButtonText: 'Close'
      });

    } else {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: result.message
      });
    }
  } catch (error) {
    console.error('Error:', error);
    Swal.fire({
      icon: 'error',
      title: 'Unexpected Error',
      text: 'Unable to load request details.'
    });
  }
}