export function uniqueSuffix() { return Date.now() + '-' + Math.floor(Math.random() * 100000); }
export function uniqueRegistration(prefix = 'qa') { const suffix = uniqueSuffix(); return { name: 'QA ' + suffix, email: prefix + '_' + suffix + '@example.com', password: 'Test@12345', firstName: 'QA', lastName: 'Automation', address: '123 Test Street', state: 'Karnataka', city: 'Bangalore', zipcode: '560001', mobile: '9876543210' }; }
export function parseRupees(text) { return Number(String(text).replace(/[^0-9.]/g, '')); }
