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
  for (const key of ['workers', 'manpowerRequests', 'properties', 'installments']) {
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
