// Main JavaScript file for AI Complaint Portal

// ==================== DOM Ready ====================
$(document).ready(function() {
    // Initialize Bootstrap tooltips
    initTooltips();
    
    // Initialize Bootstrap popovers
    initPopovers();
    
    // Auto-dismiss alerts
    autoDismissAlerts();
    
    // Form validation
    setupFormValidation();
    
    // File upload preview
    setupFileUploadPreview();
    
    // Initialize any charts
    if (typeof Chart !== 'undefined') {
        initCharts();
    }
});

// ==================== Tooltips ====================
function initTooltips() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
}

// ==================== Popovers ====================
function initPopovers() {
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// ==================== Auto Dismiss Alerts ====================
function autoDismissAlerts() {
    $('.alert:not(.alert-permanent)').each(function() {
        const alert = $(this);
        setTimeout(function() {
            alert.alert('close');
        }, 5000);
    });
}

// ==================== Form Validation ====================
function setupFormValidation() {
    // Add 'was-validated' class on form submission
    $('form.needs-validation').each(function() {
        const form = $(this);
        form.on('submit', function(event) {
            if (this.checkValidity() === false) {
                event.preventDefault();
                event.stopPropagation();
            }
            this.classList.add('was-validated');
        });
    });

    // Real-time validation feedback
    $('form .form-control').on('blur', function() {
        const input = $(this);
        const form = input.closest('form');
        if (form.hasClass('was-validated')) {
            if (this.checkValidity()) {
                input.removeClass('is-invalid').addClass('is-valid');
            } else {
                input.removeClass('is-valid').addClass('is-invalid');
            }
        }
    });
}

// ==================== File Upload Preview ====================
function setupFileUploadPreview() {
    $('input[type="file"][data-preview]').each(function() {
        const input = $(this);
        const previewContainer = $(input.data('preview'));
        
        input.on('change', function() {
            const files = this.files;
            previewContainer.empty();
            
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    const preview = $('<div class="preview-item"></div>');
                    
                    if (file.type.startsWith('image/')) {
                        preview.html(`
                            <img src="${e.target.result}" class="img-thumbnail" style="max-height: 150px;">
                            <p class="small text-muted mt-1">${file.name}</p>
                        `);
                    } else if (file.type.startsWith('audio/')) {
                        preview.html(`
                            <audio controls style="width: 100%;">
                                <source src="${e.target.result}" type="${file.type}">
                                Your browser does not support the audio element.
                            </audio>
                            <p class="small text-muted mt-1">${file.name}</p>
                        `);
                    } else {
                        preview.html(`
                            <div class="file-icon">
                                <i class="fas fa-file fa-3x text-primary"></i>
                                <p class="small text-muted mt-1">${file.name}</p>
                            </div>
                        `);
                    }
                    
                    previewContainer.append(preview);
                };
                
                reader.readAsDataURL(file);
            }
        });
    });
}

// ==================== Charts ====================
function initCharts() {
    // Initialize charts if chart containers exist
    $('.chart-container').each(function() {
        const container = $(this);
        const chartId = container.attr('id');
        const chartData = container.data('chart');
        
        if (chartData && typeof chartData === 'object') {
            const ctx = document.getElementById(chartId).getContext('2d');
            new Chart(ctx, chartData);
        }
    });
}

// ==================== AJAX Setup ====================
$.ajaxSetup({
    headers: {
        'X-Requested-With': 'XMLHttpRequest'
    },
    error: function(xhr, status, error) {
        if (xhr.status === 401) {
            // Unauthorized - redirect to login
            window.location.href = '/login';
        } else if (xhr.status === 403) {
            // Forbidden
            showAlert('You do not have permission to perform this action.', 'danger');
        } else if (xhr.status === 404) {
            // Not found
            showAlert('Resource not found.', 'danger');
        } else if (xhr.status === 500) {
            // Server error
            showAlert('An internal server error occurred. Please try again later.', 'danger');
        }
    }
});

// ==================== Utility Functions ====================

// Show alert message
function showAlert(message, type = 'info') {
    const alertClass = {
        'success': 'alert-success',
        'danger': 'alert-danger',
        'warning': 'alert-warning',
        'info': 'alert-info'
    };
    
    const alertHtml = `
        <div class="alert ${alertClass[type] || 'alert-info'} alert-dismissible fade show" role="alert">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'danger' ? 'exclamation-circle' : 'info-circle'} me-2"></i>
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    
    const alertContainer = $('#alert-container');
    if (alertContainer.length) {
        alertContainer.append(alertHtml);
    } else {
        // Fallback: show in a modal or as a toast
        console.log('Alert:', message);
    }
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// Get status color
function getStatusColor(status) {
    const colors = {
        'new': 'primary',
        'open': 'info',
        'in-progress': 'warning',
        'resolved': 'success',
        'closed': 'secondary',
        'rejected': 'danger'
    };
    return colors[status.toLowerCase()] || 'secondary';
}

// Get priority color
function getPriorityColor(priority) {
    const colors = {
        'high': 'danger',
        'medium': 'warning',
        'low': 'success'
    };
    return colors[priority.toLowerCase()] || 'secondary';
}

// Generate complaint ID
function generateComplaintId() {
    const prefix = 'CMP';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
}

// Debounce function for search inputs
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ==================== Export for global use ====================
window.showAlert = showAlert;
window.formatDate = formatDate;
window.getStatusColor = getStatusColor;
window.getPriorityColor = getPriorityColor;
window.generateComplaintId = generateComplaintId;
window.debounce = debounce;

console.log('AI Complaint Portal initialized successfully!');