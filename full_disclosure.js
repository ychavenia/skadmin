// ============================================
// FULL DISCLOSURE - WITH BARANGAY FILTER
// ============================================

let disclosureData = {
  "CBYDP": {
    title: "CBYDP",
    description: "Citizen's Budget Year-end Document Package",
    files: [
      {
        id: 1,
        title: "CBYDP Report 2025 - Almacén",
        description: "Comprehensive budget report for Almacén",
        url: "https://sk-unisan.gt.tc/htdocs/uploads/disclosure/sample1.pdf",
        originalName: "cbydp_report_2025_almacen.pdf",
        type: "pdf",
        extension: "pdf",
        uploadDate: "2026-01-10",
        startYear: "2025",
        endYear: "2026",
        year: null,
        barangay: "Almacén",
        fileSize: 103896
      },
      {
        id: 2,
        title: "CBYDP Financial Statement - Balagtás",
        description: "Financial statement for Balagtás",
        url: "https://sk-unisan.gt.tc/htdocs/uploads/disclosure/sample2.pdf",
        originalName: "financial_statement_balagtas.pdf",
        type: "pdf",
        extension: "pdf",
        uploadDate: "2026-01-09",
        startYear: "2024",
        endYear: "2025",
        year: null,
        barangay: "Balagtás",
        fileSize: 256000
      },
      {
        id: 4,
        title: "CBYDP Budget Summary - Almacén",
        description: "Budget summary for Almacén",
        url: "https://sk-unisan.gt.tc/htdocs/uploads/disclosure/sample3.pdf",
        originalName: "budget_summary_almacen.pdf",
        type: "pdf",
        extension: "pdf",
        uploadDate: "2026-01-08",
        startYear: "2025",
        endYear: "2026",
        year: null,
        barangay: "Almacén",
        fileSize: 150000
      }
    ]
  },
  "ABYIP": {
    title: "ABYIP",
    description: "Annual Budget Year-end Investment Plan",
    files: [
      {
        id: 3,
        title: "Investment Plan 2025 - Punta",
        description: "Annual investment planning document for Punta",
        url: "https://sk-unisan.gt.tc/htdocs/uploads/disclosure/sample4.pdf",
        originalName: "investment_plan_2025_punta.pdf",
        type: "pdf",
        extension: "pdf",
        uploadDate: "2026-01-08",
        year: "2025",
        barangay: "Punta",
        fileSize: 180000
      }
    ]
  },
  "Quarterly RCB": {
    title: "Quarterly RCB",
    description: "Register of Cash in Bank Reports",
    files: []
  },
  "Annual Budget": {
    title: "Annual Budget",
    description: "Annual Budget Documents",
    files: []
  },
  "Monthly Itemized": {
    title: "Monthly Itemized",
    description: "List of Purchase Request",
    files: []
  }
};

const barangays = [
  "Almacén", "Balagtás", "Balanacan", "Bulo Ibabâ", "Bulo Ilaya",
  "Bonifacio", "Burgos", "Cabulihan Ibabâ", "Cabulihan Ilaya", "Caigdál",
  "F. De Jesús (Poblacion)", "General Luna", "Kalilayan Ibabâ", "Kalilayan Ilaya",
  "Mabini", "Mairok Ibaba", "Mairok Ilaya", "Malvar", "Maputat", "Muliguin",
  "Pagaguasan", "Panaon Ibabâ", "Panaon Ilaya", "Pláridel", "Poctol", "Punta",
  "R. Lapu-lapu (Poblacion)", "R. Magsaysay (Poblacion)", "Raja Solimán (Poblacion)",
  "Rizal Ibabâ", "Rizal Ilaya", "San Roque", "Socorro", "Tagumpay", "Tubas", "Tubigan"
];

let selectedBarangay = null;
let currentCategory = null;

// ============================================
// INITIALIZATION
// ============================================
function initializeFullDisclosure() {
  console.log('🚀 Initializing Full Disclosure...');
  
  document.addEventListener('click', function(e) {
    const link = e.target.closest('#full-disclosure-link');
    if (link) {
      e.preventDefault();
      console.log('✅ Full Disclosure clicked!');
      loadFullDisclosurePage();
    }
  });
  
  console.log('✅ Full Disclosure initialized');
}

// ============================================
// LOAD FULL DISCLOSURE PAGE
// ============================================
function loadFullDisclosurePage() {
  console.log('📄 Loading Full Disclosure page...');
  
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
  
  // Load the Full Disclosure HTML
  container.innerHTML = generateFullDisclosureHTML();
  
  // Show the container
  container.style.display = 'block';
  
  console.log('✅ Full Disclosure page loaded successfully!');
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
function generateFullDisclosureHTML() {
  return `
    <div class="disclosure-page">
      <div class="disclosure-header">
        <h2>Full Disclosure</h2>
      </div>
      
      <div class="disclosure-cards-grid">
        ${renderDisclosureCards()}
      </div>
    </div>
    
    <!-- Category Modal with Barangay Filter -->
    <div id="disclosure-category-modal" class="disclosure-category-modal">
      <div class="disclosure-category-modal-content">
        <span class="disclosure-category-modal-close" onclick="closeCategoryModal()">&times;</span>
        
        <h3 id="category-modal-title"></h3>
        <p id="category-modal-description" class="category-description"></p>
        
        <!-- Barangay Filter Section -->
        <div class="barangay-filter-section">
          <h4><i class="fas fa-filter"></i> Select Barangay</h4>
          <select id="barangay-filter" class="barangay-select" onchange="filterByBarangay()">
            <option value="">-- Select a Barangay --</option>
            ${barangays.map(brgy => `<option value="${brgy}">${brgy}</option>`).join('')}
          </select>
        </div>
        
        <!-- Files Container -->
        <div class="category-files-container" id="files-container-wrapper" style="display: none;">
          <h4 class="files-section-title">Available Files</h4>
          <div id="category-files-grid" class="category-files-grid"></div>
        </div>
        
        <!-- No Selection Message -->
        <div id="no-barangay-message" class="no-barangay-selected">
          <i class="fas fa-map-marker-alt"></i>
          <p>Please select a barangay to view files</p>
        </div>
      </div>
    </div>
    
    <!-- File Preview Modal -->
    <div id="disclosure-file-modal" class="disclosure-file-modal">
      <div class="disclosure-file-modal-content">
        <span class="disclosure-file-modal-close" onclick="closeFileModal()">&times;</span>
        
        <h3 id="file-modal-title"></h3>
        
        <div id="file-modal-info" class="file-modal-info">
          <div class="file-modal-metadata" id="file-modal-metadata"></div>
          <p id="file-modal-description" class="file-modal-description"></p>
        </div>
        
        <div id="file-modal-preview" class="file-modal-preview-container"></div>
        
        <div class="file-modal-actions">
          <button id="file-modal-download" class="btn-file-modal-action">
            <i class="fas fa-download"></i> Download
          </button>
        </div>
      </div>
    </div>
  `;
}

// ============================================
// RENDER CARDS
// ============================================
function renderDisclosureCards() {
  let html = '';
  
  for (let categoryKey in disclosureData) {
    const category = disclosureData[categoryKey];
    const fileCount = category.files.length;
    
    html += `
      <div class="disclosure-overview-card" data-category="${categoryKey}" onclick="openCategoryDetails('${categoryKey}')">
        <div class="card-icon">
          <span class="icon-document">📄</span>
        </div>
        <div class="card-content">
          <h3 class="card-title">${category.title}</h3>
          <p class="card-description">${category.description}</p>
          <div class="card-file-count">
            <span class="file-count-badge">${fileCount} ${fileCount === 1 ? 'file' : 'files'}</span>
          </div>
        </div>
        <button class="btn-view-details" onclick="event.stopPropagation(); openCategoryDetails('${categoryKey}')">
          View Details →
        </button>
      </div>
    `;
  }
  
  return html;
}

// ============================================
// OPEN CATEGORY DETAILS
// ============================================
function openCategoryDetails(categoryKey) {
  currentCategory = categoryKey;
  selectedBarangay = null;
  
  const category = disclosureData[categoryKey];
  const modal = document.getElementById('disclosure-category-modal');
  const titleEl = document.getElementById('category-modal-title');
  const descEl = document.getElementById('category-modal-description');
  const barangaySelect = document.getElementById('barangay-filter');
  const filesContainer = document.getElementById('files-container-wrapper');
  const noBarangayMsg = document.getElementById('no-barangay-message');
  
  if (!modal) {
    console.error('Modal not found');
    return;
  }
  
  titleEl.textContent = category.title;
  descEl.textContent = category.description;
  
  if (barangaySelect) {
    barangaySelect.value = '';
  }
  
  modal.style.display = 'block';
  if (filesContainer) filesContainer.style.display = 'none';
  if (noBarangayMsg) noBarangayMsg.style.display = 'block';
  
  console.log('✅ Category modal opened:', categoryKey);
}

// ============================================
// CLOSE CATEGORY MODAL
// ============================================
function closeCategoryModal() {
  const modal = document.getElementById('disclosure-category-modal');
  if (modal) {
    modal.style.display = 'none';
    selectedBarangay = null;
    currentCategory = null;
  }
}

// ============================================
// FILTER BY BARANGAY
// ============================================
function filterByBarangay() {
  const barangaySelect = document.getElementById('barangay-filter');
  const filesContainer = document.getElementById('files-container-wrapper');
  const filesGrid = document.getElementById('category-files-grid');
  const noBarangayMsg = document.getElementById('no-barangay-message');
  
  if (!barangaySelect || !currentCategory) return;
  
  selectedBarangay = barangaySelect.value;
  
  if (!selectedBarangay) {
    filesContainer.style.display = 'none';
    noBarangayMsg.style.display = 'block';
    return;
  }
  
  filesContainer.style.display = 'block';
  noBarangayMsg.style.display = 'none';
  
  const category = disclosureData[currentCategory];
  const filteredFiles = category.files.filter(file => 
    file.barangay === selectedBarangay
  );
  
  if (filteredFiles.length === 0) {
    filesGrid.innerHTML = `
      <p class="no-files">No files found for ${selectedBarangay}</p>
    `;
  } else {
    filesGrid.innerHTML = renderCategoryFiles(filteredFiles);
  }
  
  console.log(`✅ Filtered files for ${selectedBarangay}:`, filteredFiles.length);
}

// ============================================
// RENDER CATEGORY FILES
// ============================================
function renderCategoryFiles(files) {
  return files.map(file => {
    const uploadDate = new Date(file.uploadDate);
    const formattedDate = uploadDate.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    
    let yearDisplay = '';
    if (file.startYear && file.endYear) {
      yearDisplay = `<p class="file-year">${file.startYear} - ${file.endYear}</p>`;
    } else if (file.year) {
      yearDisplay = `<p class="file-year">${file.year}</p>`;
    }
    
    let fileSizeDisplay = file.fileSize ? formatFileSize(file.fileSize) : '';
    
    return `
      <div class="category-file-card" data-id="${file.id}">
        <div class="file-thumbnail">
          ${getFileThumbnail(file)}
        </div>
        
        <div class="file-info">
          <h4 class="file-title">${file.title}</h4>
          ${yearDisplay}
          <p class="file-type">${file.extension.toUpperCase()}${fileSizeDisplay ? ' • ' + fileSizeDisplay : ''}</p>
          <p class="file-date">Uploaded: ${formattedDate}</p>
        </div>
        
        <div class="file-actions">
          <button class="btn-view-file" onclick="viewFile(${file.id}, '${currentCategory}')">
            <i class="fas fa-eye"></i> View
          </button>
          <button class="btn-download-file" onclick="downloadFile(${file.id}, '${currentCategory}')">
            <i class="fas fa-download"></i> Download
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// ============================================
// FILE THUMBNAIL
// ============================================
function getFileThumbnail(file) {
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
// VIEW FILE
// ============================================
function viewFile(fileId, categoryKey) {
  const file = disclosureData[categoryKey].files.find(f => f.id === fileId);
  if (!file) {
    console.error('File not found');
    return;
  }
  
  const modal = document.getElementById('disclosure-file-modal');
  const titleEl = document.getElementById('file-modal-title');
  const metadataEl = document.getElementById('file-modal-metadata');
  const descriptionEl = document.getElementById('file-modal-description');
  const previewEl = document.getElementById('file-modal-preview');
  const downloadBtn = document.getElementById('file-modal-download');
  
  if (!modal) {
    console.error('File modal not found');
    return;
  }
  
  titleEl.textContent = file.title;
  
  const uploadDate = new Date(file.uploadDate);
  const formattedDate = uploadDate.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
  
  let periodDisplay = '';
  if (file.startYear && file.endYear) {
    periodDisplay = `<span><strong>Period:</strong> ${file.startYear} - ${file.endYear}</span>`;
  } else if (file.year) {
    periodDisplay = `<span><strong>Year:</strong> ${file.year}</span>`;
  }
  
  metadataEl.innerHTML = `
    <span><strong>Type:</strong> ${file.extension.toUpperCase()}</span>
    <span><strong>Size:</strong> ${formatFileSize(file.fileSize)}</span>
    ${periodDisplay}
    <span><strong>Uploaded:</strong> ${formattedDate}</span>
  `;
  
  descriptionEl.textContent = file.description || 'No description available';
  
  if (file.type === 'pdf') {
    previewEl.innerHTML = `<iframe src="${file.url}" class="modal-pdf" frameborder="0"></iframe>`;
  } else if (file.type === 'image') {
    previewEl.innerHTML = `<img src="${file.url}" alt="${file.title}" class="modal-image">`;
  } else if (file.type === 'doc') {
    previewEl.innerHTML = `
      <div class="doc-preview-placeholder">
        <div class="doc-icon-large">📝</div>
        <p><strong class="file-name">${file.originalName || file.title}</strong></p>
        <p>Preview not available for DOC files</p>
        <p>Click download to view the file</p>
      </div>
    `;
  } else {
    previewEl.innerHTML = `
      <div class="generic-preview-placeholder">
        <div class="generic-icon-large">📁</div>
        <p><strong class="file-name">${file.originalName || file.title}</strong></p>
        <p>Preview not available for this file type</p>
        <p>Click download to view the file</p>
      </div>
    `;
  }
  
  downloadBtn.onclick = function() {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.originalName || file.title;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  closeCategoryModal();
  modal.style.display = 'block';
  
  console.log('✅ File modal opened:', file.title);
}

// ============================================
// CLOSE FILE MODAL
// ============================================
function closeFileModal() {
  const modal = document.getElementById('disclosure-file-modal');
  if (modal) {
    modal.style.display = 'none';
  }
}

// ============================================
// DOWNLOAD FILE
// ============================================
function downloadFile(fileId, categoryKey) {
  const file = disclosureData[categoryKey].files.find(f => f.id === fileId);
  if (file) {
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.originalName || file.title;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  else if (bytes < 1048576) return (bytes / 1024).toFixed(2) + ' KB';
  else return (bytes / 1048576).toFixed(2) + ' MB';
}

// ============================================
// LOAD FILES FROM DATABASE (For future use)
// ============================================
async function loadActiveDisclosureFiles() {
  console.log('📂 Loading files from database...');
  
  try {
    const response = await fetch('../disclosure/get_disclosure_files.php');
    const result = await response.json();
    
    if (result.success && result.files && result.files.length > 0) {
      for (let category in disclosureData) {
        disclosureData[category].files = [];
      }
      
      result.files.forEach(file => {
        if (disclosureData[file.category]) {
          disclosureData[file.category].files.push({
            id: file.id,
            title: file.title,
            description: file.description,
            url: file.file_path,
            originalName: file.file_name,
            type: file.file_type,
            extension: file.file_type,
            uploadDate: file.uploaded_at,
            startYear: file.start_year,
            endYear: file.end_year,
            year: file.year,
            barangay: file.barangay,
            fileSize: file.file_size
          });
        }
      });
      
      console.log('✅ Files loaded from database:', result.files.length);
    } else {
      console.log('⚠️ No files from database, using sample data');
    }
  } catch (error) {
    console.error('❌ Error loading files (using sample data):', error);
  }
}

// ============================================
// MAKE FUNCTIONS GLOBAL
// ============================================
window.initializeFullDisclosure = initializeFullDisclosure;
window.loadFullDisclosurePage = loadFullDisclosurePage;
window.openCategoryDetails = openCategoryDetails;
window.closeCategoryModal = closeCategoryModal;
window.filterByBarangay = filterByBarangay;
window.viewFile = viewFile;
window.downloadFile = downloadFile;
window.closeFileModal = closeFileModal;

// ============================================
// AUTO-INITIALIZE
// ============================================
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeFullDisclosure);
} else {
  initializeFullDisclosure();
}

console.log('✅ Full Disclosure script loaded');