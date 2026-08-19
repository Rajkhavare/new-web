// ============================================================================
// MongoDB Integration Layer - Complete API Communication
// ============================================================================

const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken') || null;
let userData = null;
let currentUser = null;
let currentYear = new Date().getFullYear().toString();

// Loading indicator
function showLoading() {
  let loader = document.getElementById('loading');
  if (!loader) {
    loader = document.createElement('div');
    loader.id = 'loading';
    loader.style.cssText = 'display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,0.9);color:white;padding:25px 50px;border-radius:12px;z-index:99999;font-size:18px;font-weight:bold;box-shadow:0 5px 15px rgba(0,0,0,0.3);';
    loader.textContent = 'Loading...';
    document.body.appendChild(loader);
  }
  loader.style.display = 'block';
}

function hideLoading() {
  const loader = document.getElementById('loading');
  if (loader) loader.style.display = 'none';
}

// API call helper with error handling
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
    hideLoading();
    
    if (!response.ok) {
      if (response.status === 401) {
        // JWT expired or invalid
        authToken = null;
        localStorage.removeItem('authToken');
        alert('Session expired. Please login again.');
        showSection('secLogin');
        throw new Error('Unauthorized');
      }
      throw new Error(data.message || 'API request failed');
    }
    
    return data;
  } catch (error) {
    hideLoading();
    console.error('API Error:', error);
    if (error.message === 'Failed to fetch') {
      alert('Backend server unavailable. Please ensure the server is running on port 5000.');
    }
    throw error;
  }
}

// Fetch complete user data from MongoDB
async function fetchUserData() {
  try {
    const result = await apiCall('/user/data', { method: 'GET' });
    if (result.success) {
      userData = result.data;
      currentUser = userData.loginId;
      // Ensure records exists
      if (!userData.records) userData.records = {};
      if (!userData.masterMembers) userData.masterMembers = [];
      return userData;
    }
  } catch (error) {
    console.error('Failed to fetch user data:', error);
    throw error;
  }
}

// Save complete year data to MongoDB
async function saveYearData(year, yearData) {
  try {
    await apiCall(`/user/years/${year}`, {
      method: 'PUT',
      body: JSON.stringify(yearData)
    });
  } catch (error) {
    console.error('Failed to save year data:', error);
    throw error;
  }
}

// Update group name
async function updateGroupName(groupName) {
  try {
    await apiCall('/user/data', {
      method: 'PUT',
      body: JSON.stringify({ groupName })
    });
  } catch (error) {
    console.error('Failed to update group name:', error);
    throw error;
  }
}

// Add master member via API
async function addMemberAPI(name, defaultAmount) {
  try {
    await apiCall('/user/members', {
      method: 'POST',
      body: JSON.stringify({ name, defaultAmount })
    });
  } catch (error) {
    console.error('Failed to add member:', error);
    throw error;
  }
}

// Remove master member via API
async function removeMemberAPI(name) {
  try {
    await apiCall(`/user/members/${encodeURIComponent(name)}`, {
      method: 'DELETE'
    });
  } catch (error) {
    console.error('Failed to remove member:', error);
    throw error;
  }
}

// Add new year via API
async function addYearAPI(year) {
  try {
    await apiCall('/user/years', {
      method: 'POST',
      body: JSON.stringify({ year })
    });
  } catch (error) {
    console.error('Failed to add year:', error);
    throw error;
  }
}

// Delete year via API
async function deleteYearAPI(year) {
  try {
    await apiCall(`/user/years/${year}`, {
      method: 'DELETE'
    });
  } catch (error) {
    console.error('Failed to delete year:', error);
    throw error;
  }
}

// Import user data (bulk update)
async function importDataAPI(completeData) {
  try {
    await apiCall('/user/data', {
      method: 'PUT',
      body: JSON.stringify(completeData)
    });
  } catch (error) {
    console.error('Failed to import data:', error);
    throw error;
  }
}

// Check if backend is available
async function checkBackendConnection() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, { method: 'GET' });
    return response.ok;
  } catch (error) {
    return false;
  }
}
