// API Base URL - Points to backend on port 3000
const API_URL = 'http://localhost:3000/api/contacts';

// DOM Elements
const contactForm = document.getElementById('contact-form');
const contactsList = document.getElementById('contacts-list');
const loading = document.getElementById('loading');
const emptyState = document.getElementById('empty-state');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');

// Form inputs
const contactIdInput = document.getElementById('contact-id');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const addressInput = document.getElementById('address');

// State
let editMode = false;

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadContacts();
    setupEventListeners();
});

// Event listeners
function setupEventListeners() {
    contactForm.addEventListener('submit', handleSubmit);
    cancelBtn.addEventListener('click', resetForm);
}

// Load all contacts
async function loadContacts() {
    try {
        loading.style.display = 'block';
        contactsList.innerHTML = '';
        emptyState.style.display = 'none';

        const response = await fetch(API_URL);
        const result = await response.json();

        loading.style.display = 'none';

        if (result.success && result.data.length > 0) {
            result.data.forEach(contact => renderContact(contact));
        } else {
            emptyState.style.display = 'block';
        }
    } catch (error) {
        loading.style.display = 'none';
        console.error('Error loading contacts:', error);
        alert('Failed to load contacts. Make sure the backend is running!');
    }
}

// Render single contact
function renderContact(contact) {
    const contactCard = document.createElement('div');
    contactCard.className = 'contact-card';
    contactCard.innerHTML = `
        <div class="contact-header">
            <div class="contact-name">${contact.name}</div>
            <div class="contact-actions">
                <button class="btn-edit" onclick="editContact('${contact._id}')">Edit</button>
                <button class="btn-delete" onclick="deleteContact('${contact._id}')">Delete</button>
            </div>
        </div>
        <div class="contact-info">
            <p><strong>📞 Phone:</strong> ${contact.phone}</p>
            ${contact.email ? `<p><strong>✉️ Email:</strong> ${contact.email}</p>` : ''}
            ${contact.address ? `<p><strong>📍 Address:</strong> ${contact.address}</p>` : ''}
        </div>
    `;
    contactsList.appendChild(contactCard);
}

// Handle form submission
async function handleSubmit(e) {
    e.preventDefault();

    const contactData = {
        name: nameInput.value,
        phone: phoneInput.value,
        email: emailInput.value,
        address: addressInput.value
    };

    try {
        let response;
        if (editMode) {
            const contactId = contactIdInput.value;
            response = await fetch(`${API_URL}/${contactId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });
        } else {
            response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(contactData)
            });
        }

        const result = await response.json();

        if (result.success) {
           // alert(editMode ? 'Contact updated!' : 'Contact added!');
            resetForm();
            loadContacts();
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error saving contact:', error);
        alert('Failed to save contact!');
    }
}

// Edit contact
async function editContact(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        const result = await response.json();

        if (result.success) {
            const contact = result.data;
            
            contactIdInput.value = contact._id;
            nameInput.value = contact.name;
            phoneInput.value = contact.phone;
            emailInput.value = contact.email || '';
            addressInput.value = contact.address || '';

            editMode = true;
            formTitle.textContent = 'Edit Contact';
            submitBtn.textContent = 'Update Contact';
            cancelBtn.style.display = 'block';

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Error loading contact:', error);
        alert('Failed to load contact!');
    }
}

// Delete contact
async function deleteContact(id) {
    if (!confirm('Are you sure you want to delete this contact?')) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });

        const result = await response.json();

        if (result.success) {
            alert('Contact deleted!');
            loadContacts();
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error('Error deleting contact:', error);
        alert('Failed to delete contact!');
    }
}

// Reset form
function resetForm() {
    contactForm.reset();
    contactIdInput.value = '';
    editMode = false;
    formTitle.textContent = 'Add New Contact';
    submitBtn.textContent = 'Add Contact';
    cancelBtn.style.display = 'none';
}