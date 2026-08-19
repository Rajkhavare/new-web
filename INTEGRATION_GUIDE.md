# Integration Guide - Converting to MongoDB Version

## Quick Integration Steps

Since the full HTML file is very large, here's how to integrate MongoDB into your existing `index.html`:

### Method 1: Use the Integration Script (Recommended)

I'll create a simpler approach - add the API client and modify just the JavaScript functions.

### Method 2: Manual Integration

Follow these steps to convert your existing `index.html` to use MongoDB:

#### Step 1: Add API Configuration at the top of `<script>` section

Replace the current data model comment and variable declarations with:

```javascript
// API Configuration
const API_BASE_URL = 'http://localhost:5000/api';
let authToken = localStorage.getItem('authToken') || null;
let userData = null;
let currentUser = null;
let currentYear = new Date().getFullYear().toString();

// API Helper Functions
function showLoading() {
  const loading = document.getElementById('loading');
  if (loading) loading.style.display = 'block';
}

function hideLoading() {
  const loading = document.getElementById('loading');
  if (loading) loading.style.display = 'none';
}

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
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    hideLoading();
    console.error('API Error:', error);
    throw error;
  }
}
```

#### Step 2: Add Loading indicator to HTML

Add this right after the `<body>` tag:

```html
<div id="loading" style="display:none;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,0.8);color:white;padding:20px 40px;border-radius:10px;z-index:9999;">
  Loading...
</div>
```

#### Step 3: Update Registration Function

Replace the `doRegister()` function:

```javascript
async function doRegister(){
  const g = $('regGroup').value.trim();
  const id = $('regId').value.trim();
  const pass = $('regPass').value;
  
  if(!g || !id || !pass){ 
    $('regMsg').textContent = 'सर्व फील्ड भरा'; 
    return; 
  }
  
  try {
    const result = await apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        loginId: id,
        password: pass,
        groupName: g
      })
    });
    
    if (result.success) {
      $('regMsg').textContent = result.message;
      $('regGroup').value=''; 
      $('regId').value=''; 
      $('regPass').value='';
      showSection('secLogin');
    }
  } catch (error) {
    $('regMsg').textContent = error.message || 'Registration failed';
  }
}
```

#### Step 4: Update Login Function

Replace the `doLogin()` function:

```javascript
async function doLogin(){
  const id = $('loginId').value.trim();
  const pass = $('loginPass').value;
  
  try {
    const result = await apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        loginId: id,
        password: pass
      })
    });
    
    if (result.success && result.token) {
      authToken = result.token;
      localStorage.setItem('authToken', authToken);
      currentUser = result.loginId;
      
      // Fetch user data
      await fetchUserData();
      
      $('mainNav').style.display = 'flex';
      $('headerRight').innerHTML = `<strong>${result.groupName || id}</strong> &nbsp; <button class="btn-secondary small" onclick="doLogout()">Logout</button>`;
      
      populateYearSelect();
      
      if(!userData.records) userData.records = {};
      if(!userData.records[currentYear]) {
        await addYearRecord(currentYear);
      }
      
      showSection('secApp');
      navOpen('dashboard');
      $('loginId').value=''; 
      $('loginPass').value='';
    }
  } catch (error) {
    $('loginMsg').textContent = error.message || 'Login failed — ID किंवा Password तपासा';
  }
}
```

#### Step 5: Add Data Fetch Function

Add this new function:

```javascript
async function fetchUserData() {
  try {
    const result = await apiCall('/user/data', {
      method: 'GET'
    });
    
    if (result.success) {
      userData = result.data;
      currentUser = userData.loginId;
    }
  } catch (error) {
    console.error('Failed to fetch user data:', error);
    alert('Failed to load user data');
  }
}
```

#### Step 6: Update Logout Function

Replace `doLogout()`:

```javascript
function doLogout(){
  authToken = null;
  currentUser = null;
  userData = null;
  localStorage.removeItem('authToken');
  $('mainNav').style.display = 'none';
  $('headerRight').innerHTML = '';
  showSection('secLogin');
}
```

