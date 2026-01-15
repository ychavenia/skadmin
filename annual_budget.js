let annualBudgetData = {
  title: "Annual Budget",
  description: "Annual Budget Documents by Barangay",
  files: [
    {
      id: 1,
      title: "Annual Budget 2025 - Almacén",
      description: "Complete annual budget for Almacén",
      url: "https://sk-unisan.gt.tc/htdocs/uploads/annual_budget/sample1.pdf",
      originalName: "annual_budget_2025_almacen.pdf",
      type: "pdf",
      extension: "pdf",
      uploadDate: "2026-01-10",
      year: "2025",
      barangay: "Almacén",
      fileSize: 203896
    },
    {
      id: 2,
      title: "Annual Budget 2025 - Balagtás",
      description: "Complete annual budget for Balagtás",
      url: "https://sk-unisan.gt.tc/htdocs/uploads/annual_budget/sample2.pdf",
      originalName: "annual_budget_2025_balagtas.pdf",
      type: "pdf",
      extension: "pdf",
      uploadDate: "2026-01-09",
      year: "2025",
      barangay: "Balagtás",
      fileSize: 356000
    },
    {
      id: 3,
      title: "Annual Budget 2024 - Punta",
      description: "Complete annual budget for Punta",
      url: "https://sk-unisan.gt.tc/htdocs/uploads/annual_budget/sample3.pdf",
      originalName: "annual_budget_2024_punta.pdf",
      type: "pdf",
      extension: "pdf",
      uploadDate: "2025-12-15",
      year: "2024",
      barangay: "Punta",
      fileSize: 280000
    }
  ]
};

const barangaysAB = [
  "Almacén", "Balagtás", "Balanacan", "Bulo Ibabâ", "Bulo Ilaya",
  "Bonifacio", "Burgos", "Cabulihan Ibabâ", "Cabulihan Ilaya", "Caigdál",
  "F. De Jesús (Poblacion)", "General Luna", "Kalilayan Ibabâ", "Kalilayan Ilaya",
  "Mabini", "Mairok Ibaba", "Mairok Ilaya", "Malvar", "Maputat", "Muliguin",
  "Pagaguasan", "Panaon Ibabâ", "Panaon Ilaya", "Pláridel", "Poctol", "Punta",
  "R. Lapu-lapu (Poblacion)", "R. Magsaysay (Poblacion)", "Raja Solimán (Poblacion)",
  "Rizal Ibabâ", "Rizal Ilaya", "San Roque", "Socorro", "Tagumpay", "Tubas", "Tubigan"
];

let selectedBarangayAB = null;

// ============================================
// INITIALIZATION
// ============================================
function initializeAnnualBudget() {
  console.log('🚀 Initializing Annual Budget...');
  
  document.addEventListener('click', function(e) {
    const link = e.target.closest('#annualBudgetBtn');
    if (link) {
      e.preventDefault();
      console.log('✅ Annual Budget clicked!');
      loadAnnualBudgetPage();
    }
  });
  
  console.log('✅ Annual Budget initialized');
}

// ============================================
// LOAD ANNUAL BUDGET PAGE
// ============================================
function loadAnnualBudgetPage() {
  console.log('📄 Loading Annual Budget page...');
  
  // Hide all dashboard sections FIRST
  hideAllDashboardSections();
  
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
  
  // Load the Annual Budget HTML
  container.innerHTML = generateAnnualBudgetHTML();
  
  // Show the container
  container.style.display = 'block';
  
  console.log('✅ Annual Budget page loaded successfully!');
  console.log('Container innerHTML length:', container.innerHTML.length);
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
      console.log(`✅ Hidden section: ${sectionId}`);
    }
  });
}

// ============================================
// GENERATE HTML
// ============================================
function generateAnnualBudgetHTML() {
  const fileCount = annualBudgetData.files.length;
  
  return `
    <div class="disclosure-page">
      <div class="disclosure-header">
        <h2>Annual Budget</h2>
      </div>
      
      <div class="disclosure-cards-grid">
        <div class="disclosure-overview-card" onclick="openAnnualBudgetModal()">
          <div class="card-icon">
            <span class="icon-document">📄</span>
          </div>
          <div class="card-content">
            <h3 class="card-title">${annualBudgetData.title}</h3>
            <p class="card-description">${annualBudgetData.description}</p>
            <div class="card-file-count">
              <span class="file-count-badge">${fileCount} ${fileCount === 1 ? 'file' : 'files'}</span>
            </div>
          </div>
          <button class="btn-view-details" onclick="event.stopPropagation(); openAnnualBudgetModal()">
            View Details →
          </button>
        </div>
      </div>
    </div>
    
    <!-- Annual Budget Modal with Barangay Filter -->
    <div id="annual-budget-modal" class="disclosure-category-modal">
      <div class="disclosure-category-modal-content">
        <span class="disclosure-category-modal-close" onclick="closeAnnualBudgetModal()">&times;</span>
        
        <h3 id="annual-budget-modal-title">${annualBudgetData.title}</h3>
        <p id="annual-budget-modal-description" class="category-description">${annualBudgetData.description}</p>
        
        <!-- Barangay Filter Section -->
        <div class="barangay-filter-section">
          <h4><i class="fas fa-filter"></i> Select Barangay</h4>
          <select id="barangay-filter-ab" class="barangay-select" onchange="filterAnnualBudgetByBarangay()">
            <option value="">-- Select a Barangay --</option>
            ${barangaysAB.map(brgy => `<option value="${brgy}">${brgy}</option>`).join('')}
          </select>
        </div>
        
        <!-- Files Container -->
        <div class="category-files-container" id="ab-files-container-wrapper" style="display: none;">
          <h4 class="files-section-title">Available Files</h4>
          <div id="annual-budget-files-grid" class="category-files-grid"></div>
        </div>
        
        <!-- No Selection Message -->
        <div id="ab-no-barangay-message" class="no-barangay-selected">
          <i class="fas fa-map-marker-alt"></i>
          <p>Please select a barangay to view files</p>
        </div>
      </div>
    </div>
    
    <!-- File Preview Modal -->
    <div id="annual-budget-file-modal" class="disclosure-file-modal">
      <div class="disclosure-file-modal-content">
        <span class="disclosure-file-modal-close" onclick="closeAnnualBudgetFileModal()">&times;</span>
        
        <h3 id="ab-file-modal-title"></h3>
        
        <div id="ab-file-modal-info" class="file-modal-info">
          <div class="file-modal-metadata" id="ab-file-modal-metadata"></div>
          <p id="ab-file-modal-description" class="file-modal-description"></p>
        </div>
        
        <div id="ab-file-modal-preview" class="file-modal-preview-container"></div>
        
        <div class="file-modal-actions">
          <button id="ab-file-modal-download" class="btn-file-modal-action">
            <i class="fas fa-download"></i> Download
          </button>
        </div>
      </div>
    </div>
  `;
}

// ============================================
// MODAL FUNCTIONS
// ============================================
function openAnnualBudgetModal() {
  selectedBarangayAB = null;
  const modal = document.getElementById('annual-budget-modal');
  const barangaySelect = document.getElementById('barangay-filter-ab');
  const filesContainer = document.getElementById('ab-files-container-wrapper');
  const noBarangayMsg = document.getElementById('ab-no-barangay-message');
  
  if (!modal) { 
    console.error('❌ Modal not found'); 
    return; 
  }
  
  if (barangaySelect) barangaySelect.value = '';
  modal.style.display = 'block';
  
  if (filesContainer) filesContainer.style.display = 'none';
  if (noBarangayMsg) noBarangayMsg.style.display = 'block';
  
  console.log('✅ Annual Budget modal opened');
}

function closeAnnualBudgetModal() {
  const modal = document.getElementById('annual-budget-modal');
  if (modal) { 
    modal.style.display = 'none'; 
    selectedBarangayAB = null; 
  }
}

// ============================================
// FILTER BY BARANGAY
// ============================================
function filterAnnualBudgetByBarangay() {
  const barangaySelect = document.getElementById('barangay-filter-ab');
  const filesContainer = document.getElementById('ab-files-container-wrapper');
  const filesGrid = document.getElementById('annual-budget-files-grid');
  const noBarangayMsg = document.getElementById('ab-no-barangay-message');
  
  if (!barangaySelect) return;
  
  selectedBarangayAB = barangaySelect.value;
  
  if (!selectedBarangayAB) {
    filesContainer.style.display = 'none';
    noBarangayMsg.style.display = 'block';
    return;
  }
  
  filesContainer.style.display = 'block';
  noBarangayMsg.style.display = 'none';
  
  const filteredFiles = annualBudgetData.files.filter(file => file.barangay === selectedBarangayAB);
  
  if (filteredFiles.length === 0) {
    filesGrid.innerHTML = `<p class="no-files">No files found for ${selectedBarangayAB}</p>`;
  } else {
    filesGrid.innerHTML = renderAnnualBudgetFiles(filteredFiles);
  }
  
  console.log(`✅ Filtered files for ${selectedBarangayAB}:`, filteredFiles.length);
}

// ============================================
// RENDER FILES
// ============================================
function renderAnnualBudgetFiles(files) {
  return files.map(file => {
    const uploadDate = new Date(file.uploadDate);
    const formattedDate = uploadDate.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
    
    let yearDisplay = file.year ? `<p class="file-year">${file.year}</p>` : '';
    let fileSizeDisplay = file.fileSize ? formatFileSize(file.fileSize) : '';
    
    return `
      <div class="category-file-card" data-id="${file.id}">
        <div class="file-thumbnail">${getABFileThumbnail(file)}</div>
        <div class="file-info">
          <h4 class="file-title">${file.title}</h4>
          ${yearDisplay}
          <p class="file-type">${file.extension.toUpperCase()}${fileSizeDisplay ? ' • ' + fileSizeDisplay : ''}</p>
          <p class="file-date">Uploaded: ${formattedDate}</p>
        </div>
        <div class="file-actions">
          <button class="btn-view-file" onclick="viewAnnualBudgetFile(${file.id})">
            <i class="fas fa-eye"></i> View
          </button>
          <button class="btn-download-file" onclick="downloadAnnualBudgetFile(${file.id})">
            <i class="fas fa-download"></i> Download
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function getABFileThumbnail(file) {
  if (file.type === 'image') {
    return `<img src="${file.url}" alt="${file.title}">`;
  } else if (file.type === 'pdf') {
    return `<div class="file-icon pdf-icon">📄</div>`;
  } else if (file.type === 'doc') {
    return `<div class="file-icon doc-icon">📝</div>`;
  }
  return `<div class="file-icon generic-icon">📁</div>`;
}

// ============================================
// VIEW FILE FUNCTION - COMPLETE!
// ============================================
function viewAnnualBudgetFile(fileId) {
  console.log('👁️ Viewing file:', fileId);
  
  const file = annualBudgetData.files.find(f => f.id === fileId);
  
  if (!file) {
    console.error('❌ File not found:', fileId);
    alert('Error: File not found!');
    return;
  }
  
  const modal = document.getElementById('annual-budget-file-modal');
  const title = document.getElementById('ab-file-modal-title');
  const metadata = document.getElementById('ab-file-modal-metadata');
  const description = document.getElementById('ab-file-modal-description');
  const preview = document.getElementById('ab-file-modal-preview');
  const downloadBtn = document.getElementById('ab-file-modal-download');
  
  if (!modal) {
    console.error('❌ File modal not found!');
    return;
  }
  
  // Set title
  if (title) title.textContent = file.title;
  
  // Set metadata
  if (metadata) {
    const uploadDate = new Date(file.uploadDate);
    const formattedDate = uploadDate.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
    
    metadata.innerHTML = `
      <span><strong>Barangay:</strong> ${file.barangay}</span>
      <span><strong>Year:</strong> ${file.year || 'N/A'}</span>
      <span><strong>Type:</strong> ${file.extension.toUpperCase()}</span>
      <span><strong>Size:</strong> ${formatFileSize(file.fileSize)}</span>
      <span><strong>Uploaded:</strong> ${formattedDate}</span>
    `;
  }
  
  // Set description
  if (description) {
    description.textContent = file.description || 'No description available.';
  }
  
  // Set preview
  if (preview) {
    if (file.type === 'pdf') {
      preview.innerHTML = `
        <iframe src="${file.url}" class="modal-pdf" type="application/pdf"></iframe>
      `;
    } else if (file.type === 'image') {
      preview.innerHTML = `
        <img src="${file.url}" alt="${file.title}" class="modal-image">
      `;
    } else if (file.type === 'doc') {
      preview.innerHTML = `
        <div class="doc-preview-placeholder">
          <div class="doc-icon-large">📝</div>
          <p><strong class="file-name">${file.originalName}</strong></p>
          <p>Document preview not available.</p>
          <p>Click the download button to view this file.</p>
        </div>
      `;
    } else {
      preview.innerHTML = `
        <div class="generic-preview-placeholder">
          <div class="generic-icon-large">📁</div>
          <p><strong class="file-name">${file.originalName}</strong></p>
          <p>Preview not available for this file type.</p>
          <p>Click the download button to view this file.</p>
        </div>
      `;
    }
  }
  
  // Set download button
  if (downloadBtn) {
    downloadBtn.onclick = function() {
      downloadAnnualBudgetFile(fileId);
    };
  }
  
  // Show modal
  modal.style.display = 'block';
  
  console.log('✅ File modal opened for:', file.title);
}

function closeAnnualBudgetFileModal() {
  const modal = document.getElementById('annual-budget-file-modal');
  if (modal) {
    modal.style.display = 'none';
  }
}

// ============================================
// DOWNLOAD FILE FUNCTION - COMPLETE!
// ============================================
function downloadAnnualBudgetFile(fileId) {
  console.log('⬇️ Downloading file:', fileId);
  
  const file = annualBudgetData.files.find(f => f.id === fileId);
  
  if (!file) {
    console.error('❌ File not found:', fileId);
    alert('Error: File not found!');
    return;
  }
  
  // Create a temporary anchor element
  const link = document.createElement('a');
  link.href = file.url;
  link.download = file.originalName || `file_${fileId}.${file.extension}`;
  link.target = '_blank';
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  console.log('✅ Download initiated for:', file.originalName);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  
  if (bytes < 1024) {
    return bytes + ' B';
  } else if (bytes < 1048576) {
    return (bytes / 1024).toFixed(2) + ' KB';
  } else {
    return (bytes / 1048576).toFixed(2) + ' MB';
  }
}

// ============================================
// MAKE FUNCTIONS GLOBAL
// ============================================
window.initializeAnnualBudget = initializeAnnualBudget;
window.loadAnnualBudgetPage = loadAnnualBudgetPage;
window.openAnnualBudgetModal = openAnnualBudgetModal;
window.closeAnnualBudgetModal = closeAnnualBudgetModal;
window.filterAnnualBudgetByBarangay = filterAnnualBudgetByBarangay;
window.viewAnnualBudgetFile = viewAnnualBudgetFile;
window.downloadAnnualBudgetFile = downloadAnnualBudgetFile;
window.closeAnnualBudgetFileModal = closeAnnualBudgetFileModal;

// ============================================
// AUTO-INITIALIZE
// ============================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeAnnualBudget);
} else {
  initializeAnnualBudget();
}

console.log('✅ Annual Budget script loaded');