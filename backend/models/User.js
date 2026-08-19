const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  loginId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  groupName: {
    type: String,
    required: true,
    trim: true
  },
  masterMembers: [{
    type: String,
    trim: true
  }],
  records: {
    type: Map,
    of: {
      group: {
        est: String,
        prevBalancePrincipal: { type: Number, default: 0 },
        prevBalanceInterest: { type: Number, default: 0 },
        prevBalance: { type: Number, default: 0 },
        moto: String,
        groupLogo: String, // base64 encoded image
        ganpatiLogo: String, // base64 encoded image
        ganpatiDonorName: String,
        fontStyle: String
      },
      membersAmounts: {
        type: Map,
        of: mongoose.Schema.Types.Mixed // Can be number or empty string
      },
      committee: [{
        name: String,
        role: String
      }],
      donations: [{
        donorName: String,
        type: { type: String, enum: ['cash', 'item'] },
        amount: Number,
        itemName: String,
        itemValue: Number
      }],
      expenseGroups: {
        type: Map,
        of: [{
          name: String,
          a1: Number,
          a2: Number,
          total: Number
        }]
      },
      signRoles: [String]
    }
  }
}, {
  timestamps: true
});

// Indexes for better query performance
userSchema.index({ loginId: 1 });

module.exports = mongoose.model('User', userSchema);
