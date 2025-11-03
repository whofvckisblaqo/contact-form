// Get form elements
const form = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectInput = document.getElementById('subject');
const messageInput = document.getElementById('message');

// Get modal elements
const modal = document.getElementById('submissionsModal');
const viewBtn = document.querySelector('.view-btn');
const closeBtn = document.querySelector('.close');
const clearBtn = document.querySelector('.clear-btn');
const submissionsList = document.getElementById('submissionsList');

// Function to get all submissions from local storage
function getSubmissions() {
    const submissions = localStorage.getItem('contactSubmissions');
    return submissions ? JSON.parse(submissions) : [];
}

// Function to save submission to local storage
function saveSubmission(data) {
    const submissions = getSubmissions();
    submissions.push(data);
    localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
}

// Handle form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Create submission object
    const submission = {
        id: Date.now(),
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        subject: subjectInput.value.trim(),
        message: messageInput.value.trim(),
        timestamp: new Date().toISOString(),
        dateFormatted: new Date().toLocaleString()
    };
    
    // Save to local storage
    saveSubmission(submission);
    
    // Show success message
    alert('Thank you! Your message has been saved successfully.');
    
    // Reset form
    form.reset();
    
    // Log to console
    console.log('Submission saved:', submission);
});

// Display all submissions
function displaySubmissions() {
    const submissions = getSubmissions();
    
    if (submissions.length === 0) {
        submissionsList.innerHTML = '<p class="empty-message">No submissions yet.</p>';
        return;
    }
    
    // Sort by newest first
    submissions.sort((a, b) => b.id - a.id);
    
    submissionsList.innerHTML = submissions.map(sub => `
        <div class="submission-item">
            <p><strong>Name:</strong> ${sub.name}</p>
            <p><strong>Email:</strong> ${sub.email}</p>
            <p><strong>Phone:</strong> ${sub.phone}</p>
            <p><strong>Subject:</strong> ${sub.subject}</p>
            <p><strong>Message:</strong> ${sub.message}</p>
            <p class="submission-date">Submitted: ${sub.dateFormatted}</p>
        </div>
    `).join('');
}

// Open modal
viewBtn.addEventListener('click', function() {
    displaySubmissions();
    modal.style.display = 'block';
});

// Close modal when clicking X
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});



// Auto-save form data as draft (optional feature)
const inputs = [nameInput, emailInput, phoneInput, subjectInput, messageInput];

inputs.forEach(input => {
    input.addEventListener('input', function() {
        const draftData = {
            name: nameInput.value,
            email: emailInput.value,
            phone: phoneInput.value,
            subject: subjectInput.value,
            message: messageInput.value
        };
        localStorage.setItem('contactDraft', JSON.stringify(draftData));
    });
});

// Load draft on page load
window.addEventListener('DOMContentLoaded', function() {
    const draft = localStorage.getItem('contactDraft');
    
    if (draft) {
        const draftData = JSON.parse(draft);
        nameInput.value = draftData.name || '';
        emailInput.value = draftData.email || '';
        phoneInput.value = draftData.phone || '';
        subjectInput.value = draftData.subject || '';
        messageInput.value = draftData.message || '';
    }
});

// Clear draft after successful submission
form.addEventListener('submit', function() {
    localStorage.removeItem('contactDraft');
});