// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken') || null;
let userData = null;
let currentUser = null;
let currentYear = new Date().getFullYear().toString();

// API Helper Functions
async function apiCall(endpoint, options = {}) {
  showLoading();
  try {
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    if (authToken) {
      headers['Authorization'] = `Bearer ${authToken}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  } finally {
    hideLoading();
  }
}

function showLoading() {
  document.getElementById('loading').style.display = 'block';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

// Auth API
async function registerUser(loginId, password, groupName) {
  const data = await apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ loginId, password, groupName })
  });
  return data;
}

async function loginUser(loginId, password) {
  const data = await apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ loginId, password })
  });
  
  if (data.success && data.token) {
    authToken = data.token;
    localStorage.setItem('authToken', authToken);
    currentUser = data.loginId;
  }
  
  return data;
}

function logoutUser() {
  authToken = null;
  currentUser = null;
  userData = null;
  localStorage.removeItem('authToken');
}

// User Data API
async function fetchUserData() {
  const data = await apiCall('/user/data', {
    method: 'GET'
  });
  
  if (data.success) {
    userData = data.data;
    currentUser = userData.loginId;
  }
  
  return data;
}

async function updateUserData(updates) {
  const data = await apiCall('/user/data', {
    method: 'PUT',
    body: JSON.stringify(updates)
  });
  return data;
}

async function addMember(name, defaultAmount) {
  const data = await apiCall('/user/members', {
    method: 'POST',
    body: JSON.stringify({ name, defaultAmount })
  });
  return data;
}

async function removeMember(name) {
  const data = await apiCall(`/user/members/${encodeURIComponent(name)}`, {
    method: 'DELETE'
  });
  return data;
}

async function addYear(year) {
  const data = await apiCall('/user/years', {
    method: 'POST',
    body: JSON.stringify({ year })
  });
  return data;
}

async function deleteYear(year) {
  const data = await apiCall(`/user/years/${year}`, {
    method: 'DELETE'
  });
  return data;
}

async function updateYearData(year, yearData) {
  const data = await apiCall(`/user/years/${year}`, {
    method: 'PUT',
    body: JSON.stringify(yearData)
  });
  return data;
}

// Helper function to save current year data
async function saveCurrentYearData() {
  if (!userData || !userData.records || !userData.records[currentYear]) {
    return;
  }
  
  const yearData = userData.records[currentYear];
  await updateYearData(currentYear, yearData);
}

// Get local userData helper
function getUser() {
  return userData;
}

function getCurrentYearData() {
  if (!userData || !userData.records) return null;
  return userData.records[currentYear] || null;
}
