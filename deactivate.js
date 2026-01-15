// Function to deactivate account without confirmation
function deactivateAccount(accountId) {
    // Show loading state
    const button = event.target.closest('button');
    const originalHTML = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Deactivating...';
    button.disabled = true;
    
    // Make API call to deactivate account
    fetch(`/api/deactivate-account/${accountId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        accountId: accountId,
        status: 'deactivated'
      })
    })
    .then(response => response.json())
    .then(data => {
      if (data.success) {
        // Show success message
        showNotification('Account deactivated successfully!', 'success');
        
        // Remove row from table or reload data
        loadAccountsData();
        
        // Reset button
        button.innerHTML = originalHTML;
        button.disabled = false;
      } else {
        throw new Error(data.message || 'Failed to deactivate account');
      }
    })
    .catch(error => {
      console.error('Error:', error);
      showNotification('Failed to deactivate account. Please try again.', 'error');
      
      // Reset button
      button.innerHTML = originalHTML;
      button.disabled = false;
    });
  }
  
  // Helper function to show notifications
  function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 15px 20px;
      background: ${type === 'success' ? '#10b981' : '#ef4444'};
      color: white;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 9999;
      animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  }
  
  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);

  // Add this to your script.js file or create a new notifications handler

// Function to show notifications section
function showNotificationsSection() {
  // Hide all sections
  document.querySelectorAll('.main-section').forEach(section => {
      section.style.display = 'none';
  });
  
  // Hide dashboard
  const dashboard = document.getElementById('dashboardMain');
  if (dashboard) dashboard.style.display = 'none';
  
  // Show notifications section
  const notificationsSection = document.getElementById('notificationsSection');
  if (notificationsSection) {
      notificationsSection.style.display = 'block';
  }
  
  // Update active state in sidebar
  document.querySelectorAll('#sidebar .side-menu li').forEach(li => {
      li.classList.remove('active');
  });
  
  // Find and activate the notifications sidebar item
  const sidebarNotifBtn = document.getElementById('sidebarNotificationsBtn');
  if (sidebarNotifBtn) {
      sidebarNotifBtn.parentElement.classList.add('active');
  }
}

// Event listener for SIDEBAR notifications button
const sidebarNotificationsBtn = document.getElementById('sidebarNotificationsBtn');
if (sidebarNotificationsBtn) {
  sidebarNotificationsBtn.addEventListener('click', function(e) {
      e.preventDefault();
      showNotificationsSection();
  });
}

// Event listener for NAVBAR notifications icon
const notificationsBtn = document.getElementById('notificationsBtn');
if (notificationsBtn) {
  notificationsBtn.addEventListener('click', function(e) {
      e.preventDefault();
      showNotificationsSection();
  });
}

// Also handle clicks on the notification icon itself (the bell icon)
document.addEventListener('DOMContentLoaded', function() {
  // Make sure both buttons work
  const sidebarBtn = document.getElementById('sidebarNotificationsBtn');
  const navbarBtn = document.getElementById('notificationsBtn');
  
  if (sidebarBtn) {
      sidebarBtn.onclick = function(e) {
          e.preventDefault();
          showNotificationsSection();
          return false;
      };
  }
  
  if (navbarBtn) {
      navbarBtn.onclick = function(e) {
          e.preventDefault();
          showNotificationsSection();
          return false;
      };
  }
});