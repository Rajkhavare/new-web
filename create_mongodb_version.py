#!/usr/bin/env python3
"""
Script to create fully MongoDB-integrated index.html
This replaces ALL localStorage usage with MongoDB API calls
"""

import re

# Read the backup file
with open('index-localStorage-BACKUP.html', 'r', encoding='utf-8') as f:
    content = f.read()

# Step 1: Replace the data model comment and initial variables
old_script_start = '''<script>
/* Data model stored under localStorage.users keyed by loginId
users = {
  [id]: {
    password: "...",
    groupName: "...",
    masterMembers: ["A","B",...],
    records: {
      "2025": {
         group: { est, prevBalance, prevBalancePrincipal, prevBalanceInterest, moto, groupLogo (base64), ganpatiLogo (base64), ganpatiDonorName, fontStyle },
         membersAmounts: { "A":100, "B":200, ... },
         committee: [{name,role},...],
         donations: [{donorName, type, amount, itemName, itemValue},...],
         expenseGroups: { "स्वागत खर्च": [{name:"हार", a1:500, a2:0, total:500}] },
         signRoles: [...]
      }, ...
    }
  }
}
*/

let users = JSON.parse(localStorage.getItem("users") || "{}");
let currentUser = null;
let currentYear = new Date().getFullYear().toString();

// helper
const $ = id => document.getElementById(id);'''

new_script_start = '''<script>
/* ============================================================================
   MongoDB-Powered Ganapati Mandal Management System
   All data stored in MongoDB via REST API - NO localStorage for app data
   ============================================================================ */

// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken') || null; // Only JWT token in localStorage
let userData = null; // All application data comes from MongoDB
let currentUser = null;
let currentYear = new Date().getFullYear().toString();

// Helper
const $ = id => document.getElementById(id);

// Loading indicator functions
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

// API call helper with comprehensive error handling
async function apiCall(endpoint, options = {}) {
  showLoading();
  try {
    const headers = { 'Content-Type': 'application/json', ...options.headers };
    if (authToken) headers['Authorization'] = `Bearer ${authToken}`;
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
    const data = await response.json();
    hideLoading();
    
    if (!response.ok) {
      if (response.status === 401) {
        authToken = null;
        localStorage.removeItem('authToken');
        alert('Session expired. Please login again.');
        currentUser = null;
        userData = null;
        showSection('secLogin');
        throw new Error('Unauthorized');
      }
      throw new Error(data.message || 'Request failed');
    }
    return data;
  } catch (error) {
    hideLoading();
    if (error.message === 'Failed to fetch') {
      alert('Cannot connect to backend server.\\n\\nPlease ensure:\\n1. Backend server is running\\n2. Server is on http://localhost:5000\\n3. CORS is enabled');
    }
    throw error;
  }
}

// Fetch complete user data from MongoDB
async function fetchUserData() {
  const result = await apiCall('/user/data', { method: 'GET' });
  if (result.success) {
    userData = result.data;
    currentUser = userData.loginId;
    if (!userData.records) userData.records = {};
    if (!userData.masterMembers) userData.masterMembers = [];
    return userData;
  }
}

// Save year data to MongoDB
async function saveYearData(year, yearData) {
  await apiCall(`/user/years/${year}`, {
    method: 'PUT',
    body: JSON.stringify(yearData)
  });
}

// Helper to get current year record
function getCurrentYearRecord() {
  if (!userData || !userData.records || !userData.records[currentYear]) {
    return null;
  }
  return userData.records[currentYear];
}'''

content = content.replace(old_script_start, new_script_start)

print("✅ Step 1: Replaced script initialization")
print(f"File size: {len(content)} characters")

# Save the modified content
with open('index-mongodb-complete-step1.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("✅ Saved step 1 to index-mongodb-complete-step1.html")
print("\n📝 Next: Run step 2 script to replace all functions...")
