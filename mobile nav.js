// Mobile menu toggle functionality
document.addEventListener('DOMContentLoaded', function() {
    const sidebar = document.getElementById('sidebar');
    const menuBtn = document.querySelector('#content nav .bx-menu');
    const overlay = document.createElement('div');
    
    // Create overlay element
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    
    // Check if we're on mobile
    function isMobile() {
        return window.innerWidth <= 768;
    }
    
    // Toggle sidebar
    function toggleSidebar() {
        if (isMobile()) {
            const isOpen = sidebar.classList.contains('show');
            
            if (isOpen) {
                closeSidebar();
            } else {
                openSidebar();
            }
        } else {
            // Desktop behavior (original toggle)
            sidebar.classList.toggle('hide');
        }
    }
    
    // Open sidebar on mobile
    function openSidebar() {
        sidebar.classList.remove('hide');
        sidebar.classList.add('show');
        overlay.classList.add('active');
        document.body.classList.add('sidebar-open');
    }
    
    // Close sidebar on mobile
    function closeSidebar() {
        sidebar.classList.remove('show');
        sidebar.classList.add('hide');
        overlay.classList.remove('active');
        document.body.classList.remove('sidebar-open');
    }
    
    // Menu button click handler
    if (menuBtn) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleSidebar();
        });
    }
    
    // Close sidebar when clicking overlay
    overlay.addEventListener('click', closeSidebar);
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (isMobile() && sidebar.classList.contains('show')) {
            if (!sidebar.contains(e.target) && !menuBtn.contains(e.target)) {
                closeSidebar();
            }
        }
    });
    
    // Prevent sidebar clicks from closing it
    sidebar.addEventListener('click', function(e) {
        e.stopPropagation();
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (!isMobile() && sidebar.classList.contains('show')) {
            // Reset to desktop state
            sidebar.classList.remove('show');
            sidebar.classList.remove('hide');
            overlay.classList.remove('active');
            document.body.classList.remove('sidebar-open');
        } else if (isMobile() && !sidebar.classList.contains('show') && !sidebar.classList.contains('hide')) {
            // Initialize mobile state
            sidebar.classList.add('hide');
        }
    });
    
    // Initialize proper state on load
    if (isMobile()) {
        sidebar.classList.add('hide');
        sidebar.classList.remove('show');
    } else {
        sidebar.classList.remove('show');
        sidebar.classList.remove('hide');
    }
});

// Optional: Close sidebar when pressing Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        
        if (sidebar && sidebar.classList.contains('show')) {
            sidebar.classList.remove('show');
            sidebar.classList.add('hide');
            if (overlay) overlay.classList.remove('active');
            document.body.classList.remove('sidebar-open');
        }
    }
});

// Handle sidebar menu item clicks on mobile
document.addEventListener('click', function(e) {
    const sidebarLink = e.target.closest('#sidebar .side-menu a');
    
    if (sidebarLink && window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        const overlay = document.querySelector('.sidebar-overlay');
        
        // Close sidebar after clicking a menu item on mobile
        if (sidebar && sidebar.classList.contains('show')) {
            sidebar.classList.remove('show');
            sidebar.classList.add('hide');
            if (overlay) overlay.classList.remove('active');
            document.body.classList.remove('sidebar-open');
        }
    }
});