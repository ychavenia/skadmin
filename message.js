async function loadAnonymousMessages() {
  try {
    const res = await fetch('fetch_anonymous_messages.php');
    const data = await res.json();

    const container = document.getElementById('anonymousMessageList');
    container.innerHTML = '';

    if (data.status === 'success' && data.messages.length > 0) {
      data.messages.forEach(msg => {
        const card = document.createElement('div');
        card.className = 'member-card';

        // Add pulse animation for unread
        if (msg.status === 'unread') {
          card.classList.add('unread-card');
        }

        card.innerHTML = `
          <div class="member-header">
            <h3>Anonymous</h3>
            <span class="member-role">From: ${msg.location_barangay}</span>
          </div>
          <p><strong>To:</strong> ${msg.recipient}</p>
          <div class="member-footer">
            <button class="btn-secondary" onclick="viewMessage('${msg.id}', \`${msg.message.replace(/`/g, '\\`')}\`)">👁️ View</button>
            <button class="btn-danger" onclick="deleteMessage('${msg.id}')">🗑️ Delete</button>
          </div>
        `;

        container.appendChild(card);
      });
    } else {
      container.innerHTML = '<p>No anonymous messages found.</p>';
    }

    updateUnreadCount();

  } catch (error) {
    console.error(error);
    Swal.fire({
      title: '❌ Error',
      text: 'Failed to load messages.',
      icon: 'error',
      background: 'linear-gradient(145deg, #001f3f, #003366)',
      color: '#ffffff',
      customClass: { popup: 'custom-swal' }
    });
  }
}

async function viewMessage(id, message) {
  Swal.fire({
    title: '📨 Anonymous Message',
    text: message,
    icon: 'info',
    background: 'linear-gradient(145deg, #001f3f, #003366)',
    color: '#ffffff',
    customClass: { popup: 'custom-swal' }
  });

  await fetch('mark_message_read.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: id })
  });

  loadAnonymousMessages();
}

async function deleteMessage(id) {
  const confirm = await Swal.fire({
    title: 'Are you sure?',
    text: 'This will permanently delete the message.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    background: 'linear-gradient(145deg, #001f3f, #003366)',
    color: '#ffffff',
    customClass: { popup: 'custom-swal' }
  });

  if (confirm.isConfirmed) {
    try {
      const res = await fetch('delete_anonymous_message.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id })
      });

      const result = await res.json();

      if (result.status === 'success') {
        Swal.fire({
          title: '✅ Deleted!',
          text: 'The message has been deleted.',
          icon: 'success',
          background: 'linear-gradient(145deg, #001f3f, #003366)',
          color: '#ffffff',
          customClass: { popup: 'custom-swal' }
        });
        loadAnonymousMessages();
      } else {
        Swal.fire({
          title: '❌ Error',
          text: result.message || 'Failed to delete.',
          icon: 'error',
          background: 'linear-gradient(145deg, #001f3f, #003366)',
          color: '#ffffff',
          customClass: { popup: 'custom-swal' }
        });
      }
    } catch (error) {
      console.error(error);
      Swal.fire({
        title: '❌ Error',
        text: 'Server error while deleting.',
        icon: 'error',
        background: 'linear-gradient(145deg, #001f3f, #003366)',
        color: '#ffffff',
        customClass: { popup: 'custom-swal' }
      });
    }
  }
}

async function updateUnreadCount() {
  try {
    const res = await fetch('fetch_anonymous_messages.php');
    const data = await res.json();

    if (data.status === 'success') {
      const unreadCount = data.messages.filter(msg => msg.status === 'unread').length;
      const badge = document.getElementById('unreadCount');

      if (badge) {
        if (unreadCount > 0) {
          badge.style.display = 'inline-block';
          badge.textContent = unreadCount > 9 ? '9+' : unreadCount;
        } else {
          badge.style.display = 'none';
        }
      }
    }
  } catch (error) {
    console.error('Unread count fetch error:', error);
  }
}

// Initial load
document.addEventListener('DOMContentLoaded', () => {
  loadAnonymousMessages();
  updateUnreadCount();
});
