// Navigation Highlight
const allSideMenu = document.querySelectorAll('#sidebar .side-menu.top li a');
allSideMenu.forEach(item => {
	const li = item.parentElement;

	item.addEventListener('click', function () {
		allSideMenu.forEach(i => {
			i.parentElement.classList.remove('active');
		});
		li.classList.add('active');
	});
});

// Sidebar Toggle
const menuBar = document.querySelector('#content nav .bx.bx-menu');
const sidebar = document.getElementById('sidebar');

if (menuBar && sidebar) {
	menuBar.addEventListener('click', function () {
		sidebar.classList.toggle('hide');
	});
}

// Mobile Search Toggle
const searchButton = document.querySelector('#content nav form .form-input button');
const searchButtonIcon = document.querySelector('#content nav form .form-input button .bx');
const searchForm = document.querySelector('#content nav form');

if (searchButton && searchButtonIcon && searchForm) {
	searchButton.addEventListener('click', function (e) {
		if (window.innerWidth < 576) {
			e.preventDefault();
			searchForm.classList.toggle('show');
			if (searchForm.classList.contains('show')) {
				searchButtonIcon.classList.replace('bx-search', 'bx-x');
			} else {
				searchButtonIcon.classList.replace('bx-x', 'bx-search');
			}
		}
	});
}

// Responsive Setup
if (window.innerWidth < 768 && sidebar) {
	sidebar.classList.add('hide');
} else if (window.innerWidth > 576 && searchButtonIcon && searchForm) {
	searchButtonIcon.classList.replace('bx-x', 'bx-search');
	searchForm.classList.remove('show');
}

// Window Resize Handler
window.addEventListener('resize', function () {
	if (this.innerWidth > 576 && searchButtonIcon && searchForm) {
		searchButtonIcon.classList.replace('bx-x', 'bx-search');
		searchForm.classList.remove('show');
	}
});

// 👇 DROPDOWN DOUBLE-TAP CLOSE FUNCTIONALITY
document.addEventListener("DOMContentLoaded", () => {
	// Track last clicked dropdown item
	let lastClickedDropdown = null;
	let lastClickTime = 0;
	const doubleTapDelay = 500; // milliseconds

	// Get all dropdown toggle buttons
	const dropdownToggles = document.querySelectorAll('.side-menu .dropdown-toggle, .side-menu a[href*="javascript:void(0)"], .side-menu a.has-dropdown');
	
	dropdownToggles.forEach(toggle => {
		toggle.addEventListener('click', function(e) {
			const currentTime = new Date().getTime();
			const timeDiff = currentTime - lastClickTime;
			
			// Check if this is a double-tap on the same dropdown
			if (lastClickedDropdown === this && timeDiff < doubleTapDelay) {
				// Double-tap detected - close the dropdown
				const dropdown = this.nextElementSibling;
				const parentLi = this.closest('li');
				
				if (dropdown && dropdown.classList.contains('dropdown-content')) {
					dropdown.classList.remove('show');
				}
				if (parentLi) {
					parentLi.classList.remove('active');
				}
				
				// Reset tracking
				lastClickedDropdown = null;
				lastClickTime = 0;
			} else {
				// Single tap - track this click
				lastClickedDropdown = this;
				lastClickTime = currentTime;
			}
		});
	});
});

// Dashboard Section Management
document.addEventListener("DOMContentLoaded", () => {
	// Get all section elements
	const dashboard = document.getElementById("dashboardMain");
	const trackAttendanceSection = document.getElementById("trackAttendanceSection");
	const skBulletinSection = document.getElementById("skBulletinSection");
	const postSection = document.getElementById("addPostSection");
	const profileSettingsSection = document.getElementById("profileSettingsSection");
	const notificationsSection = document.getElementById("notificationsSection");
	const certificatesSection = document.getElementById("certificatesSection");
	const viewAccountsSection = document.getElementById("viewAccountsSection");
	const approveLogbooksSection = document.getElementById("approveLogbooksSection");
	const createMeetingSection = document.getElementById("createMeetingSection");
	const viewSKMembersSection = document.getElementById("viewSKMembersSection");

	// Get all navigation buttons
	const dashboardBtn = document.getElementById("dashboardBtn");
	const trackAttendanceBtn = document.getElementById("trackAttendanceBtn");
	const skBulletinBtn = document.getElementById("skBulletinBtn");
	const postsBtn = document.getElementById("postsBtn");
	const profileSettingsBtn = document.getElementById("profileSettingsBtn");
	const notificationsBtn = document.getElementById("notificationsBtn");
	const certificatesBtn = document.getElementById("certificatesBtn");
	const viewAccountsBtn = document.getElementById("viewAccountsBtn");
	const approveLogbooksBtn = document.getElementById("approveLogbooksBtn");
	const createMeetingBtn = document.getElementById("createMeetingBtn");
	const viewSKMembersBtn = document.getElementById("viewSKMembersBtn");

	// Get profile icon
	const profileIcon = document.querySelector('.profile') || document.getElementById("profileIcon");

	// Function to clear main-content when switching back to dashboard
	function clearMainContentIfNeeded() {
		const mainContent = document.getElementById('main-content') 
		                 || document.querySelector('main') 
		                 || document.querySelector('#content main')
		                 || document.querySelector('.content');
		
		if (mainContent && mainContent.innerHTML.includes('disclosure-page')) {
			console.log('🧹 Clearing Annual Budget/Full Disclosure content');
			mainContent.innerHTML = '';
		}
	}

	// Hide all sections helper function
	function hideAllSections() {
		const sections = [
			dashboard,
			trackAttendanceSection,
			skBulletinSection,
			postSection,
			profileSettingsSection,
			notificationsSection,
			certificatesSection,
			viewAccountsSection,
			approveLogbooksSection,
			createMeetingSection,
			viewSKMembersSection
		];

		sections.forEach(section => {
			if (section) {
				section.style.display = "none";
			}
		});
	}

	// Show specific section
	function showSection(section) {
		if (section) {
			clearMainContentIfNeeded();
			hideAllSections();
			section.style.display = "block";
		}
	}

	// Initial state: only dashboard visible
	hideAllSections();
	if (dashboard) {
		dashboard.style.display = "block";
	}

	// Navigation Button Event Listeners
	if (dashboardBtn) {
		dashboardBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(dashboard);
		});
	}

	if (trackAttendanceBtn) {
		trackAttendanceBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(trackAttendanceSection);
		});
	}

	if (skBulletinBtn) {
		skBulletinBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(skBulletinSection);
		});
	}

	if (postsBtn) {
		postsBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(postSection);
			savePost();
		});
	}

	if (viewSKMembersBtn) {
		viewSKMembersBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(viewSKMembersSection);
			loadAnonymousMessages();
		});
	}

	if (profileSettingsBtn) {
		profileSettingsBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(profileSettingsSection);
		});
	}

	if (notificationsBtn) {
		notificationsBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(notificationsSection);
		});
	}

	if (certificatesBtn) {
		certificatesBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(certificatesSection);
			loadDocumentRequests();
		});
	}

	if (viewAccountsBtn) {
		viewAccountsBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(viewAccountsSection);
		});
	}

	if (approveLogbooksBtn) {
		approveLogbooksBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(approveLogbooksSection);
			fetchLogbookEntries();
		});
	}

	if (createMeetingBtn) {
		createMeetingBtn.addEventListener("click", function (e) {
			e.preventDefault();
			showSection(createMeetingSection);
		});
	}

	// Profile Icon Event Listener
	if (profileIcon && profileSettingsSection) {
		profileIcon.addEventListener('click', function(e) {
			e.preventDefault();
			console.log('Profile icon clicked');
			showSection(profileSettingsSection);
		});
	} else {
		console.error('Profile icon or profile settings section not found');
	}

	// Posts Image Validation (4 images max)
	const imageInput = document.getElementById('images');
	const postForm = document.getElementById('postForm');

	if (postForm && imageInput) {
		postForm.addEventListener('submit', function (e) {
			const files = imageInput.files;
			if (files.length > 4) {
				e.preventDefault();
				alert('You can only upload up to 4 images.');
			}
		});
	}

	// Change Password Modal
	const openModalBtn = document.getElementById("openChangePasswordModal");
	const modal = document.getElementById("changePasswordModal");
	const closeModalBtn = document.getElementById("closeModal");

	if (openModalBtn && modal) {
		openModalBtn.addEventListener("click", () => {
			modal.classList.remove("hidden");
		});
	}

	if (closeModalBtn && modal) {
		closeModalBtn.addEventListener("click", () => {
			modal.classList.add("hidden");
		});
	}

	// Close modal on outside click
	if (modal) {
		window.addEventListener("click", (e) => {
			if (e.target === modal) {
				modal.classList.add("hidden");
			}
		});
	}

	// SK Members Filter Functionality
	const applyFiltersBtn = document.getElementById("applyFiltersBtn");
	if (applyFiltersBtn) {
		applyFiltersBtn.addEventListener("click", () => {
			const searchInput = document.getElementById("searchInput");
			const barangayFilter = document.getElementById("barangayFilter");
			const statusFilter = document.getElementById("statusFilter");
			const tableBody = document.getElementById("skMembersTableBody");

			if (searchInput && barangayFilter && statusFilter && tableBody) {
				const searchValue = searchInput.value.toLowerCase();
				const barangayValue = barangayFilter.value;
				const statusValue = statusFilter.value;
				const rows = tableBody.querySelectorAll("tr");

				rows.forEach(row => {
					const name = row.cells[0]?.textContent.toLowerCase() || '';
					const barangay = row.cells[1]?.textContent || '';
					const status = row.cells[2]?.textContent || '';

					const matchesSearch = name.includes(searchValue);
					const matchesBarangay = barangayValue === "" || barangay === barangayValue;
					const matchesStatus = statusValue === "" || status === statusValue;

					if (matchesSearch && matchesBarangay && matchesStatus) {
						row.style.display = "";
					} else {
						row.style.display = "none";
					}
				});
			}
		});
	}
});

// Profile Picture Upload
const uploadPictureBtn = document.getElementById('uploadPictureBtn');
const profilePictureInput = document.getElementById('profilePictureInput');
const profilePicture = document.getElementById('profilePicture');

if (uploadPictureBtn && profilePictureInput) {
	uploadPictureBtn.addEventListener('click', () => {
		profilePictureInput.click();
	});

	profilePictureInput.addEventListener('change', (event) => {
		const file = event.target.files[0];
		if (file && profilePicture) {
			const reader = new FileReader();
			reader.onload = e => {
				profilePicture.src = e.target.result;
			};
			reader.readAsDataURL(file);
		}
	});
}

// Profile Settings Edit Functions
function toggleSection(viewId, formId) {
	const view = document.getElementById(viewId);
	const form = document.getElementById(formId);
	
	if (view && form) {
		if (view.style.display === 'none') {
			view.style.display = 'block';
			form.style.display = 'none';
		} else {
			view.style.display = 'none';
			form.style.display = 'block';
		}
	}
}

// Personal Info Edit
const editPersonalBtn = document.getElementById('editPersonalBtn');
const cancelPersonalBtn = document.getElementById('cancelPersonalBtn');
const savePersonalBtn = document.getElementById('savePersonalBtn');

if (editPersonalBtn) {
	editPersonalBtn.onclick = () => toggleSection('profileDetailsView', 'profileDetailsForm');
}

if (cancelPersonalBtn) {
	cancelPersonalBtn.onclick = () => toggleSection('profileDetailsView', 'profileDetailsForm');
}

if (savePersonalBtn) {
	savePersonalBtn.onclick = () => {
		const fullName = document.getElementById('fullNameInput')?.value || '';
		const position = document.getElementById('positionInput')?.value || '';
		const email = document.getElementById('emailInput')?.value || '';
		const mobile = document.getElementById('mobileInput')?.value || '';
		const address = document.getElementById('addressInput')?.value || '';

		const view = document.getElementById('profileDetailsView');
		if (view) {
			view.innerHTML = `
				<p><strong>Full Name:</strong> ${fullName}</p>
				<p><strong>Position:</strong> ${position}</p>
				<p><strong>Email:</strong> ${email}</p>
				<p><strong>Mobile Number:</strong> ${mobile}</p>
				<p><strong>Address:</strong> ${address}</p>
			`;
		}
		toggleSection('profileDetailsView', 'profileDetailsForm');
	};
}

// Term Duration Edit
const editTermBtn = document.getElementById('editTermBtn');
const cancelTermBtn = document.getElementById('cancelTermBtn');
const saveTermBtn = document.getElementById('saveTermBtn');

if (editTermBtn) {
	editTermBtn.onclick = () => toggleSection('termView', 'termForm');
}

if (cancelTermBtn) {
	cancelTermBtn.onclick = () => toggleSection('termView', 'termForm');
}

if (saveTermBtn) {
	saveTermBtn.onclick = () => {
		const start = document.getElementById('termStartInput')?.value || '';
		const end = document.getElementById('termEndInput')?.value || '';
		const view = document.getElementById('termView');
		if (view) {
			view.innerHTML = `
				<p><strong>Term Start:</strong> ${start}</p>
				<p><strong>Term End:</strong> ${end}</p>
			`;
		}
		toggleSection('termView', 'termForm');
	};
}

// Committee Memberships Edit
const editCommitteeBtn = document.getElementById('editCommitteeBtn');
const cancelCommitteeBtn = document.getElementById('cancelCommitteeBtn');
const saveCommitteeBtn = document.getElementById('saveCommitteeBtn');

if (editCommitteeBtn) {
	editCommitteeBtn.onclick = () => toggleSection('committeeView', 'committeeForm');
}

if (cancelCommitteeBtn) {
	cancelCommitteeBtn.onclick = () => toggleSection('committeeView', 'committeeForm');
}

if (saveCommitteeBtn) {
	saveCommitteeBtn.onclick = () => {
		const committees = document.getElementById('committeeInput')?.value || '';
		const view = document.getElementById('committeeView');
		if (view) {
			view.innerHTML = `<p><strong>Committees:</strong> ${committees}</p>`;
		}
		toggleSection('committeeView', 'committeeForm');
	};
}

// Projects Handled Edit
const editProjectsBtn = document.getElementById('editProjectsBtn');
const cancelProjectsBtn = document.getElementById('cancelProjectsBtn');
const saveProjectsBtn = document.getElementById('saveProjectsBtn');

if (editProjectsBtn) {
	editProjectsBtn.onclick = () => toggleSection('projectsView', 'projectsForm');
}

if (cancelProjectsBtn) {
	cancelProjectsBtn.onclick = () => toggleSection('projectsView', 'projectsForm');
}

if (saveProjectsBtn) {
	saveProjectsBtn.onclick = () => {
		const projects = document.getElementById('projectsInput')?.value || '';
		const listItems = projects.split('\n').map(p => `<li>${p.trim()}</li>`).join('');
		const view = document.getElementById('projectsView');
		if (view) {
			view.innerHTML = `<ul>${listItems}</ul>`;
		}
		toggleSection('projectsView', 'projectsForm');
	};
}

// Contact Info Edit
const editContactBtn = document.getElementById('editContactBtn');
const cancelContactBtn = document.getElementById('cancelContactBtn');
const saveContactBtn = document.getElementById('saveContactBtn');

if (editContactBtn) {
	editContactBtn.onclick = () => toggleSection('contactView', 'contactForm');
}

if (cancelContactBtn) {
	cancelContactBtn.onclick = () => toggleSection('contactView', 'contactForm');
}

if (saveContactBtn) {
	saveContactBtn.onclick = () => {
		const phone = document.getElementById('officePhoneInput')?.value || '';
		const email = document.getElementById('officeEmailInput')?.value || '';
		const view = document.getElementById('contactView');
		if (view) {
			view.innerHTML = `
				<p><strong>SK Office Phone:</strong> ${phone}</p>
				<p><strong>Office Email:</strong> ${email}</p>
			`;
		}
		toggleSection('contactView', 'contactForm');
	};
}

// Awards Edit
const editAwardsBtn = document.getElementById('editAwardsBtn');
const cancelAwardsBtn = document.getElementById('cancelAwardsBtn');
const saveAwardsBtn = document.getElementById('saveAwardsBtn');

if (editAwardsBtn) {
	editAwardsBtn.onclick = () => toggleSection('awardsView', 'awardsForm');
}

if (cancelAwardsBtn) {
	cancelAwardsBtn.onclick = () => toggleSection('awardsView', 'awardsForm');
}

if (saveAwardsBtn) {
	saveAwardsBtn.onclick = () => {
		const awards = document.getElementById('awardsInput')?.value || '';
		const listItems = awards.split('\n').map(a => `<li>${a.trim()}</li>`).join('');
		const view = document.getElementById('awardsView');
		if (view) {
			view.innerHTML = `<ul>${listItems}</ul>`;
		}
		toggleSection('awardsView', 'awardsForm');
	};
}

document.getElementById('postForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const form = document.getElementById('postForm');
  const formData = new FormData(form);

  Swal.fire({
    title: 'Saving Post...',
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading()
  });

  fetch('save_post.php', {
    method: 'POST',
    body: formData
  })
  .then(response => response.json())
  .then(data => {
    Swal.close();
    if (data.status === 'success') {
      Swal.fire('✅ Success', 'Post saved successfully.', 'success').then(() => {
        form.reset();
        location.reload();
      });
    } else {
      Swal.fire('❌ Error', data.message, 'error');
    }
  })
  .catch(error => {
    Swal.close();
    Swal.fire('❌ Error', 'Failed to save post.', 'error');
  });
});