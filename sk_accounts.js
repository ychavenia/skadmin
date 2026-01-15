// Sample data (replace with actual database fetch)
const skAccounts = [
  {
    id: 1,
    firstName: 'Juan',
    surname: 'Dela Cruz',
    birthday: '2000-05-15',
    phoneNumber: '09123456789',
    position: 'SK Chairperson',
    barangay: 'Poctol',
    email: 'juan@example.com',
    status: 'Active',
    dateRegistered: '2025-06-20'
  }
  // Add more accounts here
];

// View account details
function viewAccountDetails(accountId) {
  const account = skAccounts.find(acc => acc.id === accountId);
  
  if (!account) {
    alert('Account not found!');
    return;
  }
  
  // Populate modal fields
  document.getElementById('firstName').value = account.firstName;
  document.getElementById('surname').value = account.surname;
  document.getElementById('birthday').value = account.birthday;
  document.getElementById('phoneNumber').value = account.phoneNumber;
  document.getElementById('position').value = account.position;
  document.getElementById('barangay').value = account.barangay;
  document.getElementById('email').value = account.email;
  document.getElementById('status').value = account.status;
  document.getElementById('dateRegistered').value = account.dateRegistered;
  
  // Store current account ID
  document.getElementById('accountDetailModal').dataset.accountId = accountId;
  
  // Show modal
  document.getElementById('accountDetailModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}

// Close modal
function closeAccountModal() {
  document.getElementById('accountDetailModal').style.display = 'none';
  document.body.style.overflow = '';
}

// Deactivate account
function deactivateAccount() {
  const accountId = document.getElementById('accountDetailModal').dataset.accountId;
  const account = skAccounts.find(acc => acc.id === parseInt(accountId));
  
  if (!account) return;
  
  const confirmDeactivate = confirm(
    `⚠️ Are you sure you want to deactivate the account of ${account.firstName} ${account.surname}?\n\nThis action will prevent them from accessing the system.`
  );
  
  if (confirmDeactivate) {
    // Here you would make an API call to deactivate the account
    // For now, just update the status locally
    account.status = 'Inactive';
    
    alert(`✅ Account of ${account.firstName} ${account.surname} has been deactivated.`);
    
    // Close modal and refresh table
    closeAccountModal();
    // You would call a function here to refresh the table
  }
}

// Close modal when clicking outside
document.getElementById('accountDetailModal')?.addEventListener('click', function(e) {
  if (e.target === this) {
    closeAccountModal();
  }
});

// Close modal with ESC key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const modal = document.getElementById('accountDetailModal');
    if (modal && modal.style.display === 'flex') {
      closeAccountModal();
    }
  }
});