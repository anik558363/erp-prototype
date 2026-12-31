const DB_KEY = 'multi_biz_erp_v1';

const defaultData = {
  investors: [
    { id: 'INV-1001', name: 'Anik Mondal', business: 'Projukti Construction Ltd', totalShares: 500, reservedShares: 0, walletBalance: 150000 },
    { id: 'INV-1002', name: 'Rahim Uddin', business: 'Projukti Construction Ltd', totalShares: 200, reservedShares: 0, walletBalance: 85000 },
    { id: 'INV-1003', name: 'Karim Ahmed', business: 'Projukti Construction Ltd', totalShares: 100, reservedShares: 0, walletBalance: 40000 }
  ],
  transferRequests: [],
  walletLogs: [
    { id: 'TXN-90001', date: '2026-12-31 10:00', from: 'CENTRAL-WALLET', to: 'INV-1001', amount: 150000, note: 'Initial Capital Allocation' }
  ],
  notices: [
    { id: 1, title: 'Q4 Profit Distribution Schedule', priority: 'High', audience: 'All Investors', date: '2026-12-31' },
    { id: 2, title: 'Construction Site Safety Audit', priority: 'Normal', audience: 'Construction Branch', date: '2026-12-30' }
  ],
  kpis: {
    totalInvestment: 'BDT 1,25,00,000',
    totalWorkers: 342,
    activeProperties: 18,
    centralWallet: 10000000
  },
  workers: [
    { id: 'WRK-2001', name: 'Md. Hasan Mia', category: 'Electrician', nationality: 'Bangladeshi', experienceYears: 6, expectedSalary: 45000, feeStatus: 'Paid', status: 'Verified' },
    { id: 'WRK-2002', name: 'Suman Das', category: 'Plumber', nationality: 'Bangladeshi', experienceYears: 4, expectedSalary: 38000, feeStatus: 'Paid', status: 'Verified' },
    { id: 'WRK-2003', name: 'Kamal Hossain', category: 'Mason', nationality: 'Bangladeshi', experienceYears: 8, expectedSalary: 42000, feeStatus: 'Pending', status: 'Pending Review' },
    { id: 'WRK-2004', name: 'Tariqul Islam', category: 'Welder', nationality: 'Bangladeshi', experienceYears: 5, expectedSalary: 48000, feeStatus: 'Paid', status: 'Verified' },
    { id: 'WRK-2005', name: 'Rubel Ahmed', category: 'Driver', nationality: 'Bangladeshi', experienceYears: 7, expectedSalary: 35000, feeStatus: 'Paid', status: 'Deployed' }
  ],
  manpowerRequests: [
    { id: 'MPR-3001', companyName: 'Al-Futtaim Contracting LLC', category: 'Electrician', count: 10, preferredCountry: 'UAE', status: 'Under Review', createdAt: '2026-12-30 14:20' },
    { id: 'MPR-3002', companyName: 'Gulf Star Builders', category: 'Mason', count: 15, preferredCountry: 'Saudi Arabia', status: 'Approved', createdAt: '2026-12-29 11:05' }
  ],
  properties: [
    { id: 'PROP-4001', propertyName: 'Projukti Skyline', building: 'Tower A', floor: 'Floor 3', flatNo: '3A', bedrooms: 3, bathrooms: 3, areaSqft: 1450, price: 8500000, bookingAmount: 500000, status: 'Available' },
    { id: 'PROP-4002', propertyName: 'Projukti Skyline', building: 'Tower A', floor: 'Floor 4', flatNo: '4B', bedrooms: 3, bathrooms: 2, areaSqft: 1320, price: 7800000, bookingAmount: 500000, status: 'Booked' },
    { id: 'PROP-4003', propertyName: 'Projukti Skyline', building: 'Tower B', floor: 'Floor 2', flatNo: '2A', bedrooms: 2, bathrooms: 2, areaSqft: 1100, price: 6200000, bookingAmount: 400000, status: 'Reserved' },
    { id: 'PROP-4004', propertyName: 'Green Valley Residence', building: 'Block C', floor: 'Floor 5', flatNo: '5C', bedrooms: 4, bathrooms: 4, areaSqft: 1850, price: 11200000, bookingAmount: 800000, status: 'Sold' }
  ],
  installments: [
    { id: 'INS-5001', propertyId: 'PROP-4002', flatLabel: 'Projukti Skyline — Tower A / Floor 4 / 4B', buyerName: 'Sajib Chowdhury', installmentNo: 1, dueDate: '2026-12-15', amount: 300000, status: 'Paid' },
    { id: 'INS-5002', propertyId: 'PROP-4002', flatLabel: 'Projukti Skyline — Tower A / Floor 4 / 4B', buyerName: 'Sajib Chowdhury', installmentNo: 2, dueDate: '2027-01-15', amount: 300000, status: 'Pending' },
    { id: 'INS-5003', propertyId: 'PROP-4003', flatLabel: 'Projukti Skyline — Tower B / Floor 2 / 2A', buyerName: 'Nusrat Jahan', installmentNo: 1, dueDate: '2027-01-10', amount: 250000, status: 'Pending' }
  ],
  constructionProjects: [
    { id: 'PRJ-6001', name: 'Projukti Skyline Tower A', location: 'Uttara, Dhaka', budget: 45000000, spent: 29250000, progressPct: 65, status: 'Ongoing' },
    { id: 'PRJ-6002', name: 'Green Valley Residence', location: 'Bashundhara, Dhaka', budget: 32000000, spent: 12800000, progressPct: 40, status: 'Ongoing' }
  ],
  wbsTasks: [
    { id: 'WBS-101', projectId: 'PRJ-6001', structure: 'Tower A → Floor 4', title: 'Column & Slab Casting', assignee: 'Engr. Rafiq', progressPct: 100, status: 'Completed' },
    { id: 'WBS-102', projectId: 'PRJ-6001', structure: 'Tower A → Floor 5', title: 'Brickwork & Plastering', assignee: 'Site Team B', progressPct: 60, status: 'In Progress' },
    { id: 'WBS-103', projectId: 'PRJ-6002', structure: 'Block C → Foundation', title: 'Piling & Pile Cap', assignee: 'Subcontractor X', progressPct: 85, status: 'In Progress' }
  ],
  boqMaterials: [
    { id: 'MAT-101', projectId: 'PRJ-6001', item: 'Portland Cement (50kg)', unit: 'Bags', qty: 2000, unitCost: 540, stockQty: 140, minStock: 200 },
    { id: 'MAT-102', projectId: 'PRJ-6001', item: '60-Grade MS Rod', unit: 'Tons', qty: 45, unitCost: 92000, stockQty: 12, minStock: 8 },
    { id: 'MAT-103', projectId: 'PRJ-6002', item: 'Sylhet Sand', unit: 'CFT', qty: 8000, unitCost: 65, stockQty: 900, minStock: 1200 }
  ],
  dailySiteLogs: [
    { id: 'LOG-701', projectId: 'PRJ-6001', date: '2026-12-31', workDone: 'Floor 5 shuttering & electrical conduit', workersPresent: 42, siteExpense: 38500, loggedBy: 'Engr. Rafiq' }
  ],
  accommodations: [
    { id: 'ACC-801', name: 'Projukti Suites Uttara', type: 'Hotel', roomNo: 'Room 204', dailyRate: 4500, monthlyRate: 95000, ownerName: 'Anik Mondal', status: 'Occupied' },
    { id: 'ACC-802', name: 'Skyline Serviced Apt', type: 'Apartment', roomNo: 'Apt 3B', dailyRate: 6000, monthlyRate: 120000, ownerName: 'Rahim Uddin', status: 'Available' },
    { id: 'ACC-803', name: 'Metro Workers Hostel', type: 'Hostel', roomNo: 'Bed B-12', dailyRate: 600, monthlyRate: 12000, ownerName: 'Platform Owned', status: 'Available' }
  ],
  guestBookings: [
    { id: 'GBK-901', accId: 'ACC-801', unitName: 'Projukti Suites Uttara — Room 204', guestName: 'Tanvir Hasan', checkIn: '2026-12-28', checkOut: '2027-01-04', totalAmount: 31500, status: 'Checked In' }
  ],
  rentalSplits: [
    { id: 'RNT-401', propertyName: 'Projukti Suites Uttara — Room 204', ownerName: 'Anik Mondal', grossAmount: 40000, owner75: 30000, platform25: 10000, date: '2026-12-30', status: 'Settled' },
    { id: 'RNT-402', propertyName: 'Skyline Serviced Apt — Apt 3B', ownerName: 'Rahim Uddin', grossAmount: 120000, owner75: 90000, platform25: 30000, date: '2026-12-25', status: 'Pending Payout' }
  ],
  accountsLedger: [
    { id: 'ACC-1001', date: '2026-12-31', business: 'Real Estate', account: 'Property Sales Revenue', type: 'Income', description: 'Flat 4B Booking Deposit', amount: 500000 },
    { id: 'ACC-1002', date: '2026-12-30', business: 'Hospitality', account: 'Platform Commission (25%)', type: 'Income', description: 'Uttara Suites Rental Split', amount: 10000 },
    { id: 'ACC-1003', date: '2026-12-29', business: 'Construction', account: 'Operational Expenses', type: 'Expense', description: 'Tower A Cement Procurement', amount: 216000 }
  ],
  employees: [
    { id: 'EMP-101', name: 'Farhana Yasmin', department: 'Finance & Accounts', designation: 'Senior Accountant', basicSalary: 65000, attendancePct: 98, status: 'Active' },
    { id: 'EMP-102', name: 'Mahmudul Hasan', department: 'HR & Recruitment', designation: 'HR Manager', basicSalary: 58000, attendancePct: 95, status: 'Active' },
    { id: 'EMP-103', name: 'Rafiqul Islam', department: 'Construction', designation: 'Site Engineer', basicSalary: 72000, attendancePct: 100, status: 'Active' }
  ],
  crmLeads: [
    { id: 'CRM-201', name: 'Nabil Enterprise', phone: '+880 1712-345678', interest: 'Real Estate (Flat 3A)', source: 'Website', status: 'Negotiation', followUpDate: '2027-01-03' },
    { id: 'CRM-202', name: 'Al-Noor Contracting', phone: '+971 50-4455667', interest: 'Manpower (20 Welders)', source: 'Referral', status: 'Interested', followUpDate: '2027-01-05' }
  ],
  inventoryItems: [
    { id: 'INV-01', sku: 'CEM-50KG', name: 'Portland Cement', warehouse: 'Uttara Central', qty: 140, minStock: 200, unit: 'Bags' },
    { id: 'INV-02', sku: 'ROD-60G', name: '60-Grade MS Rod', warehouse: 'Uttara Central', qty: 12, minStock: 8, unit: 'Tons' },
    { id: 'INV-03', sku: 'PPE-HLM', name: 'Safety Helmets', warehouse: 'Bashundhara Site', qty: 35, minStock: 40, unit: 'Pcs' }
  ],
  auditLogs: [
    { id: 'AUD-001', timestamp: '2026-12-31 10:00', actor: 'Super Admin', role: 'Super Administrator', module: 'Digital Wallet', action: 'Initial Capital Allocation (BDT 150,000) to INV-1001' },
    { id: 'AUD-002', timestamp: '2026-12-30 14:20', actor: 'Recruitment Mgr', role: 'Recruitment Manager', module: 'Manpower', action: 'Reviewed request MPR-3001 (Al-Futtaim Contracting)' }
  ],
  cmsPages: [
    { id: 'CMS-01', title: 'Home & Ecosystem Overview', slug: '/', section: 'Landing', status: 'Published', updatedAt: '2026-12-28' },
    { id: 'CMS-02', title: 'Investment Opportunities', slug: '/invest', section: 'Investor Portal', status: 'Published', updatedAt: '2026-12-29' },
    { id: 'CMS-03', title: 'Property Listings', slug: '/properties', section: 'Real Estate', status: 'Draft', updatedAt: '2026-12-31' }
  ]
};

function getDB() {
  const raw = localStorage.getItem(DB_KEY);
  if (!raw) {
    localStorage.setItem(DB_KEY, JSON.stringify(defaultData));
    return JSON.parse(JSON.stringify(defaultData));
  }
  const parsed = JSON.parse(raw);
  let patched = false;
  for (const key of [
    'workers', 'manpowerRequests', 'properties', 'installments',
    'constructionProjects', 'wbsTasks', 'boqMaterials', 'dailySiteLogs',
    'accommodations', 'guestBookings', 'rentalSplits',
    'accountsLedger', 'employees', 'crmLeads', 'inventoryItems', 'auditLogs', 'cmsPages'
  ]) {
    if (!Array.isArray(parsed[key])) {
      parsed[key] = JSON.parse(JSON.stringify(defaultData[key]));
      patched = true;
    }
  }
  if (patched) localStorage.setItem(DB_KEY, JSON.stringify(parsed));
  return parsed;
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function submitShareTransfer(sellerId, buyerId, qty, pricePerShare, paymentRef) {
  const db = getDB();
  const seller = db.investors.find(i => i.id === sellerId);
  const buyer = db.investors.find(i => i.id === buyerId);
  qty = parseInt(qty, 10);
  pricePerShare = parseFloat(pricePerShare);

  if (!seller) return { ok: false, msg: 'Seller not found.' };
  if (!buyer || sellerId === buyerId) return { ok: false, msg: 'Valid registered Buyer Investor ID required.' };
  const available = seller.totalShares - seller.reservedShares;
  if (qty <= 0 || qty > available) return { ok: false, msg: `Insufficient available shares. Available: ${available}` };

  seller.reservedShares += qty;
  const reqId = 'STR-' + Math.floor(10000 + Math.random() * 90000);
  db.transferRequests.unshift({
    id: reqId,
    sellerId,
    sellerName: seller.name,
    buyerId,
    buyerName: buyer.name,
    business: seller.business,
    qty,
    totalAmount: qty * pricePerShare,
    paymentRef: paymentRef || 'N/A',
    status: 'Pending Admin Review',
    createdAt: new Date().toLocaleString()
  });

  saveDB(db);
  return { ok: true, msg: `Request ${reqId} submitted! ${qty} shares locked pending Admin approval.` };
}

function processTransferRequest(reqId, action, reason = '') {
  const db = getDB();
  const req = db.transferRequests.find(r => r.id === reqId);
  if (!req || req.status !== 'Pending Admin Review') return { ok: false, msg: 'Request already processed.' };

  const seller = db.investors.find(i => i.id === req.sellerId);
  const buyer = db.investors.find(i => i.id === req.buyerId);

  if (action === 'approve') {
    seller.reservedShares -= req.qty;
    seller.totalShares -= req.qty;
    buyer.totalShares += req.qty;
    req.status = 'Transferred / Completed';
    req.adminNote = 'Approved by Super Admin';
  } else {
    seller.reservedShares -= req.qty;
    req.status = 'Rejected';
    req.adminNote = reason || 'Rejected by Admin';
  }
  saveDB(db);
  return { ok: true, msg: `Request ${reqId} marked as ${req.status}.` };
}

function sendInternalMoney(fromId, toId, amount, note) {
  const db = getDB();
  amount = parseFloat(amount);
  if (isNaN(amount) || amount < 100) return { ok: false, msg: 'Minimum transfer amount is BDT 100.' };
  if (fromId === toId) return { ok: false, msg: 'Sender and recipient cannot be the same.' };

  const sender = db.investors.find(i => i.id === fromId);
  const recipient = db.investors.find(i => i.id === toId);
  if (!sender || !recipient) return { ok: false, msg: 'Invalid sender or recipient ID.' };
  if (sender.walletBalance < amount) return { ok: false, msg: 'Insufficient wallet balance.' };

  sender.walletBalance -= amount;
  recipient.walletBalance += amount;

  const txnId = 'TXN-' + Math.floor(10000 + Math.random() * 90000);
  db.walletLogs.unshift({
    id: txnId,
    date: new Date().toLocaleString(),
    from: fromId,
    to: toId,
    amount,
    note: note || 'Internal Transfer'
  });

  saveDB(db);
  return { ok: true, msg: `Transfer successful! Txn ID: ${txnId}` };
}

function resetDemoDB() {
  localStorage.removeItem(DB_KEY);
  location.reload();
}

function submitManpowerRequest(companyName, category, count, preferredCountry) {
  const db = getDB();
  count = parseInt(count, 10);
  if (!companyName || !category || isNaN(count) || count <= 0) {
    return { ok: false, msg: 'Valid company name, category, and worker count are required.' };
  }
  const reqId = 'MPR-' + Math.floor(1000 + Math.random() * 9000);
  db.manpowerRequests.unshift({
    id: reqId,
    companyName: companyName.trim(),
    category,
    count,
    preferredCountry: preferredCountry || 'Any',
    status: 'Pending',
    createdAt: new Date().toLocaleString()
  });
  saveDB(db);
  return { ok: true, msg: `Manpower request ${reqId} submitted for ${count} ${category}(s).` };
}

function payInstallment(instId) {
  const db = getDB();
  const inst = db.installments.find(i => i.id === instId);
  if (!inst || inst.status === 'Paid') return { ok: false, msg: 'Installment already paid or not found.' };
  inst.status = 'Paid';
  saveDB(db);
  return { ok: true, msg: `Installment ${instId} marked as Paid.` };
}

function addSiteLog(projectId, workDone, workersPresent, siteExpense, loggedBy) {
  const db = getDB();
  const proj = db.constructionProjects.find(p => p.id === projectId);
  if (!proj || !workDone) return { ok: false, msg: 'Project and work summary are required.' };
  const exp = parseFloat(siteExpense) || 0;
  proj.spent += exp;
  const id = 'LOG-' + Math.floor(100 + Math.random() * 900);
  db.dailySiteLogs.unshift({
    id, projectId, date: new Date().toISOString().slice(0, 10),
    workDone: workDone.trim(), workersPresent: parseInt(workersPresent, 10) || 0,
    siteExpense: exp, loggedBy: loggedBy || 'Site Supervisor'
  });
  saveDB(db);
  return { ok: true, msg: `Site log ${id} recorded.` };
}

function createGuestBooking(accId, guestName, checkIn, checkOut, nights) {
  const db = getDB();
  const acc = db.accommodations.find(a => a.id === accId);
  if (!acc || !guestName) return { ok: false, msg: 'Unit and guest name are required.' };
  const totalAmount = (parseInt(nights, 10) || 1) * acc.dailyRate;
  const id = 'GBK-' + Math.floor(100 + Math.random() * 900);
  acc.status = 'Occupied';
  db.guestBookings.unshift({
    id, accId, unitName: `${acc.name} — ${acc.roomNo}`,
    guestName: guestName.trim(), checkIn, checkOut, totalAmount, status: 'Confirmed'
  });
  saveDB(db);
  return { ok: true, msg: `Booking ${id} confirmed (BDT ${totalAmount.toLocaleString()}).` };
}

function recordRentalRevenue(propertyName, ownerName, grossAmount) {
  const db = getDB();
  const gross = parseFloat(grossAmount);
  if (!propertyName || isNaN(gross) || gross <= 0) return { ok: false, msg: 'Valid property and gross amount required.' };
  const owner75 = Math.round(gross * 0.75);
  const platform25 = gross - owner75;
  const id = 'RNT-' + Math.floor(100 + Math.random() * 900);
  db.rentalSplits.unshift({
    id, propertyName, ownerName: ownerName || 'Property Owner',
    grossAmount: gross, owner75, platform25,
    date: new Date().toISOString().slice(0, 10), status: 'Pending Payout'
  });
  saveDB(db);
  return { ok: true, msg: `Split ${id} recorded: Owner 75% (BDT ${owner75.toLocaleString()}) / Platform 25% (BDT ${platform25.toLocaleString()}).` };
}

function addAccountEntry(business, account, type, description, amount) {
  const db = getDB();
  const amt = parseFloat(amount);
  if (!account || isNaN(amt) || amt <= 0) return { ok: false, msg: 'Valid account and amount required.' };
  const id = 'ACC-' + Math.floor(1000 + Math.random() * 9000);
  db.accountsLedger.unshift({
    id, date: new Date().toISOString().slice(0, 10),
    business, account, type, description: description || account, amount: amt
  });
  saveDB(db);
  return { ok: true, msg: `Ledger entry ${id} added.` };
}

function addCrmLead(name, phone, interest, source) {
  const db = getDB();
  if (!name || !phone) return { ok: false, msg: 'Lead name and phone are required.' };
  const id = 'CRM-' + Math.floor(100 + Math.random() * 900);
  db.crmLeads.unshift({
    id, name: name.trim(), phone: phone.trim(),
    interest: interest || 'General Inquiry', source: source || 'Website',
    status: 'New', followUpDate: new Date().toISOString().slice(0, 10)
  });
  saveDB(db);
  return { ok: true, msg: `Lead ${id} added to pipeline.` };
}
