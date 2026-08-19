const express = require('express');
const router = express.Router();
const User = require('../models/User');
const authMiddleware = require('../middleware/auth');

// All routes are protected - require authentication
router.use(authMiddleware);

// @route   GET /api/user/data
// @desc    Get all user data (masterMembers and all year records)
// @access  Private
router.get('/data', async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Convert Map to Object for JSON serialization
    const userData = {
      loginId: user.loginId,
      groupName: user.groupName,
      masterMembers: user.masterMembers,
      records: {}
    };

    // Convert records Map to plain object
    if (user.records) {
      user.records.forEach((value, key) => {
        userData.records[key] = {
          group: value.group || {},
          membersAmounts: value.membersAmounts ? Object.fromEntries(value.membersAmounts) : {},
          committee: value.committee || [],
          donations: value.donations || [],
          expenseGroups: value.expenseGroups ? Object.fromEntries(value.expenseGroups) : {},
          signRoles: value.signRoles || []
        };
      });
    }

    res.json({ 
      success: true, 
      data: userData 
    });

  } catch (error) {
    console.error('Get user data error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/user/data
// @desc    Update complete user data (for import functionality)
// @access  Private
router.put('/data', async (req, res) => {
  try {
    const { groupName, masterMembers, records } = req.body;

    const updateData = {};
    if (groupName !== undefined) updateData.groupName = groupName;
    if (masterMembers !== undefined) updateData.masterMembers = masterMembers;
    
    // Convert records object to Map
    if (records !== undefined) {
      const recordsMap = new Map();
      Object.keys(records).forEach(year => {
        const yearData = records[year];
        recordsMap.set(year, {
          group: yearData.group || {},
          membersAmounts: new Map(Object.entries(yearData.membersAmounts || {})),
          committee: yearData.committee || [],
          donations: yearData.donations || [],
          expenseGroups: new Map(Object.entries(yearData.expenseGroups || {})),
          signRoles: yearData.signRoles || []
        });
      });
      updateData.records = recordsMap;
    }

    const user = await User.findByIdAndUpdate(
      req.userId,
      updateData,
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    res.json({ 
      success: true, 
      message: 'Data updated successfully' 
    });

  } catch (error) {
    console.error('Update user data error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   POST /api/user/members
// @desc    Add a master member
// @access  Private
router.post('/members', async (req, res) => {
  try {
    const { name, defaultAmount } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ 
        success: false, 
        message: 'नाव भरा (Member name required)' 
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Check if member already exists (case-insensitive)
    const memberExists = user.masterMembers.some(
      m => m.toLowerCase() === name.trim().toLowerCase()
    );

    if (memberExists) {
      return res.status(400).json({ 
        success: false, 
        message: 'Member already exists' 
      });
    }

    // Add member to masterMembers
    user.masterMembers.push(name.trim());

    // Add member to all existing year records
    if (user.records) {
      user.records.forEach((yearData, year) => {
        if (!yearData.membersAmounts) {
          yearData.membersAmounts = new Map();
        }
        const amount = (defaultAmount === "" || defaultAmount === null || defaultAmount === undefined) 
          ? "" 
          : parseFloat(defaultAmount) || 0;
        yearData.membersAmounts.set(name.trim(), amount);
      });
    }

    await user.save();

    res.json({ 
      success: true, 
      message: 'Member added successfully' 
    });

  } catch (error) {
    console.error('Add member error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   DELETE /api/user/members/:name
// @desc    Remove a master member
// @access  Private
router.delete('/members/:name', async (req, res) => {
  try {
    const memberName = decodeURIComponent(req.params.name);

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Remove from masterMembers
    user.masterMembers = user.masterMembers.filter(m => m !== memberName);

    // Remove from all year records
    if (user.records) {
      user.records.forEach((yearData) => {
        if (yearData.membersAmounts) {
          yearData.membersAmounts.delete(memberName);
        }
      });
    }

    await user.save();

    res.json({ 
      success: true, 
      message: 'Member removed successfully' 
    });

  } catch (error) {
    console.error('Remove member error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   POST /api/user/years
// @desc    Add a new year record
// @access  Private
router.post('/years', async (req, res) => {
  try {
    const { year } = req.body;

    if (!year) {
      return res.status(400).json({ 
        success: false, 
        message: 'Year is required' 
      });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Check if year already exists
    if (user.records && user.records.has(String(year))) {
      return res.status(400).json({ 
        success: false, 
        message: 'ही वर्ष आधीच आहे (Year already exists)' 
      });
    }

    // Initialize new year record
    const membersAmounts = new Map();
    user.masterMembers.forEach(member => {
      membersAmounts.set(member, "");
    });

    const newYearData = {
      group: {},
      membersAmounts,
      committee: [],
      donations: [],
      expenseGroups: new Map(),
      signRoles: []
    };

    if (!user.records) {
      user.records = new Map();
    }
    user.records.set(String(year), newYearData);

    await user.save();

    res.json({ 
      success: true, 
      message: 'Year added successfully' 
    });

  } catch (error) {
    console.error('Add year error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   DELETE /api/user/years/:year
// @desc    Delete a year record
// @access  Private
router.delete('/years/:year', async (req, res) => {
  try {
    const { year } = req.params;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    if (user.records) {
      user.records.delete(year);
      await user.save();
    }

    res.json({ 
      success: true, 
      message: 'Year deleted successfully' 
    });

  } catch (error) {
    console.error('Delete year error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

// @route   PUT /api/user/years/:year
// @desc    Update a specific year's data
// @access  Private
router.put('/years/:year', async (req, res) => {
  try {
    const { year } = req.params;
    const yearData = req.body;

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    if (!user.records) {
      user.records = new Map();
    }

    // Convert objects to Maps where needed
    const updatedYearData = {
      group: yearData.group || {},
      membersAmounts: new Map(Object.entries(yearData.membersAmounts || {})),
      committee: yearData.committee || [],
      donations: yearData.donations || [],
      expenseGroups: new Map(Object.entries(yearData.expenseGroups || {})),
      signRoles: yearData.signRoles || []
    };

    user.records.set(year, updatedYearData);
    await user.save();

    res.json({ 
      success: true, 
      message: 'Year data updated successfully' 
    });

  } catch (error) {
    console.error('Update year error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error' 
    });
  }
});

module.exports = router;
