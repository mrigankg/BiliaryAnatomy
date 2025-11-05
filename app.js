// Navigation and UI State
let currentSection = 'home';
let currentTheme = 'light';
let isPresentationMode = false;

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initSearch();
    initThemeToggle();
    initPresentationMode();
    initAccordions();
    initTabs();
    initFilters();
    initBackToTop();
    initCharts();
    populateDataTable();
    initTableSearch();
});

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            navigateToSection(sectionId);
        });
    });
}

function navigateToSection(sectionId) {
    // Update active section
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById(sectionId).classList.add('active');
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
        }
    });
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
    currentSection = sectionId;
}

// Search Functionality
function initSearch() {
    const searchBtn = document.getElementById('searchBtn');
    const searchPanel = document.getElementById('searchPanel');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');
    
    searchBtn.addEventListener('click', () => {
        searchPanel.classList.toggle('active');
        if (searchPanel.classList.contains('active')) {
            searchInput.focus();
        }
    });
    
    closeSearch.addEventListener('click', () => {
        searchPanel.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
    });
    
    searchInput.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });
}

function performSearch(query) {
    const searchResults = document.getElementById('searchResults');
    
    if (query.length < 2) {
        searchResults.innerHTML = '';
        return;
    }
    
    const searchableContent = [
        { section: 'normal-anatomy', title: 'Normal Biliary Anatomy', keywords: ['normal', 'anatomy', 'hepatic', 'duct', 'bile', 'CBD'] },
        { section: 'huang', title: 'Huang Classification', keywords: ['huang', 'A1', 'A2', 'A3', 'A4', 'A5', 'variant'] },
        { section: 'cystic', title: 'Cystic Duct Variants', keywords: ['cystic', 'duct', 'insertion', 'medial', 'lateral'] },
        { section: 'uncommon', title: 'Uncommon Variants', keywords: ['accessory', 'aberrant', 'luschka', 'rare'] },
        { section: 'congenital', title: 'Choledochal Cysts', keywords: ['choledochal', 'cyst', 'todani', 'congenital'] },
        { section: 'clinical', title: 'Clinical Significance', keywords: ['cholecystectomy', 'transplant', 'surgery', 'complication'] },
        { section: 'imaging', title: 'Imaging Modalities', keywords: ['MRCP', 'ERCP', 'ultrasound', 'CT', 'imaging'] },
        { section: 'prevention', title: 'Prevention Strategies', keywords: ['prevention', 'CVS', 'critical view', 'safety'] },
        { section: 'statistics', title: 'Statistics & Data', keywords: ['statistics', 'data', 'prevalence', 'chart'] }
    ];
    
    const matches = searchableContent.filter(item => {
        const searchLower = query.toLowerCase();
        return item.title.toLowerCase().includes(searchLower) ||
               item.keywords.some(keyword => keyword.toLowerCase().includes(searchLower));
    });
    
    if (matches.length > 0) {
        searchResults.innerHTML = matches.map(match => `
            <div class="search-result-item" onclick="navigateToSection('${match.section}'); document.getElementById('searchPanel').classList.remove('active');">
                <strong>${match.title}</strong>
            </div>
        `).join('');
    } else {
        searchResults.innerHTML = '<div class="search-result-item">No results found</div>';
    }
}

// Theme Toggle
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.body.setAttribute('data-theme', currentTheme);
    });
}

// Presentation Mode
function initPresentationMode() {
    const presentationBtn = document.getElementById('presentationMode');
    
    presentationBtn.addEventListener('click', () => {
        isPresentationMode = !isPresentationMode;
        document.body.classList.toggle('presentation-mode');
        
        if (isPresentationMode) {
            if (document.documentElement.requestFullscreen) {
                document.documentElement.requestFullscreen();
            }
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    });
}

// Accordions
function initAccordions() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            const isActive = accordionItem.classList.contains('active');
            
            // Close all accordions in the same group
            accordionItem.parentElement.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });
            
            // Toggle current accordion
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });
}

// Tabs
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabName = btn.getAttribute('data-tab');
            
            // Update active button
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update active content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + '-tab').classList.add('active');
        });
    });
}

// Filters for Cystic Duct Variants
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const cysticCards = document.querySelectorAll('.cystic-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter cards
            cysticCards.forEach(card => {
                if (filter === 'all') {
                    card.classList.remove('hidden');
                } else {
                    const cardRisk = card.getAttribute('data-risk');
                    if (cardRisk === filter) {
                        card.classList.remove('hidden');
                    } else {
                        card.classList.add('hidden');
                    }
                }
            });
        });
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Charts Initialization
function initCharts() {
    // Huang Classification Distribution
    const huangCtx = document.getElementById('huangChart');
    if (huangCtx) {
        new Chart(huangCtx, {
            type: 'bar',
            data: {
                labels: ['A1 (Right Dominant)', 'A2 (Trifurcation)', 'A3 (Left Dominant)', 'A4 (Aberrant RA)', 'A5'],
                datasets: [{
                    label: 'Prevalence (%)',
                    data: [54, 16, 14, 5, 1],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 70,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Normal vs Variant Anatomy Pie Chart
    const anatomyPieCtx = document.getElementById('anatomyPieChart');
    if (anatomyPieCtx) {
        new Chart(anatomyPieCtx, {
            type: 'pie',
            data: {
                labels: ['Normal Anatomy', 'Anatomical Variants'],
                datasets: [{
                    data: [58, 42],
                    backgroundColor: ['#10b981', '#3b82f6']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Cystic Duct Variants
    const cysticCtx = document.getElementById('cysticChart');
    if (cysticCtx) {
        new Chart(cysticCtx, {
            type: 'bar',
            data: {
                labels: ['Normal Lateral', 'Medial', 'Low', 'Parallel', 'High', 'RHD'],
                datasets: [{
                    label: 'Prevalence (%)',
                    data: [64, 14, 7, 13, 9, 2],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 80,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
    
    // Post-Transplant Complications Timeline
    const complicationsCtx = document.getElementById('complicationsChart');
    if (complicationsCtx) {
        new Chart(complicationsCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 4', 'Week 8', 'Week 12', 'Week 24'],
                datasets: [
                    {
                        label: 'Bile Leaks',
                        data: [15, 18, 10, 5, 3, 2],
                        borderColor: '#ef4444',
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        tension: 0.4
                    },
                    {
                        label: 'Anastomotic Strictures',
                        data: [2, 5, 12, 25, 30, 28],
                        borderColor: '#f59e0b',
                        backgroundColor: 'rgba(245, 158, 11, 0.1)',
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value + '%';
                            }
                        }
                    }
                }
            }
        });
    }
}

// Populate Data Table
function populateDataTable() {
    const tableBody = document.querySelector('#variantsTable tbody');
    
    const tableData = [
        { variant: 'Huang A1 - Right Dominant', prevalence: '45-63%', risk: 'Low', significance: 'Classic Y-shaped confluence, lowest surgical risk' },
        { variant: 'Huang A2 - Trifurcation', prevalence: '11-21.5%', risk: 'Moderate', significance: 'Three-way junction, absent RHD' },
        { variant: 'Huang A3 - Left Dominant', prevalence: '12-16%', risk: 'High', significance: 'Most common variant, crossover anomaly' },
        { variant: 'Huang A4 - Aberrant RA', prevalence: '3.6-6%', risk: 'High', significance: 'Reverse crossover pattern' },
        { variant: 'Huang A5', prevalence: '0-2%', risk: 'Very High', significance: 'Complex drainage pattern' },
        { variant: 'Normal Lateral CD Insertion', prevalence: '51.5-77.2%', risk: 'Low', significance: 'Standard anatomy' },
        { variant: 'Medial CD Insertion', prevalence: '10-18%', risk: 'High', significance: 'Spiral course increases injury risk' },
        { variant: 'Low CD Insertion', prevalence: '2-11%', risk: 'Moderate', significance: 'Joins distal third of EHBD' },
        { variant: 'Parallel Course CD', prevalence: '1-25%', risk: 'High', significance: 'Runs alongside CHD >2cm' },
        { variant: 'High CD Insertion', prevalence: '9.3%', risk: 'Moderate', significance: 'Proximal EHBD junction' },
        { variant: 'CD into RHD', prevalence: '1.7%', risk: 'Very High', significance: 'Can be mistaken for CHD' },
        { variant: 'Accessory Hepatic Ducts', prevalence: '~2%', risk: 'High', significance: 'Bile leak if divided' },
        { variant: 'Aberrant Right Posterior Duct', prevalence: '~5%', risk: 'High', significance: 'High injury risk in LC' },
        { variant: 'Luschka Ducts', prevalence: 'Rare', risk: 'Moderate', significance: 'Postoperative bile leak source' },
        { variant: 'Double Cystic Duct', prevalence: 'Very Rare', risk: 'High', significance: 'Complex surgical anatomy' }
    ];
    
    tableBody.innerHTML = tableData.map(row => `
        <tr>
            <td>${row.variant}</td>
            <td>${row.prevalence}</td>
            <td><span class="risk-badge risk-${row.risk.toLowerCase().replace(' ', '-')}">${row.risk}</span></td>
            <td>${row.significance}</td>
        </tr>
    `).join('');
}

// Table Search
function initTableSearch() {
    const tableSearch = document.getElementById('tableSearch');
    const table = document.getElementById('variantsTable');
    
    if (tableSearch && table) {
        tableSearch.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const rows = table.querySelectorAll('tbody tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    row.style.display = '';
                } else {
                    row.style.display = 'none';
                }
            });
        });
    }
    
    // Export Data (visual feedback only)
    const exportBtn = document.getElementById('exportData');
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            alert('Export functionality: In a production environment, this would download the data as CSV or Excel file.');
        });
    }
}