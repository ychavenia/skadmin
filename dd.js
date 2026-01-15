// ============================================
// LOAD FULL DISCLOSURE PAGE
// ============================================
function loadFullDisclosurePage() {
    console.log('📄 Loading Full Disclosure page...');
    
    // Find main content container
    const container = document.getElementById('main-content') 
                   || document.querySelector('main') 
                   || document.querySelector('#content main')
                   || document.querySelector('.content');
    
    if (!container) {
      console.error('❌ Main content container not found!');
      alert('Error: Content container not found. Please check your HTML structure.');
      return;
    }
    
    // Load the Full Disclosure HTML
    container.innerHTML = generateFullDisclosureHTML();
    
    // Hide all dashboard sections
    hideAllDashboardSections();
    
    // Show the Full Disclosure content
    container.style.display = 'block';
    
    console.log('✅ Full Disclosure page loaded successfully!');
  }
  
  // Helper function to hide dashboard sections
  function hideAllDashboardSections() {
    const sections = [
      'dashboardMain',
      'trackAttendanceSection',
      'skBulletinSection',
      'addPostSection',
      'profileSettingsSection',
      'notificationsSection',
      'certificatesSection',
      'viewAccountsSection',
      'approveLogbooksSection',
      'createMeetingSection',
      'viewSKMembersSection'
    ];
    
    sections.forEach(sectionId => {
      const section = document.getElementById(sectionId);
      if (section) {
        section.style.display = 'none';
      }
    });
  }