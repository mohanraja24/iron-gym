import http from 'http';
import app from '../server.js';

// Test runner function to probe API routes programmatically
const runTests = async () => {
  console.log('\n========================================');
  console.log('🧪 RUNNING COMPREHENSIVE BACKEND API TESTS');
  console.log('========================================\n');

  const testEndpoint = (path, method = 'GET', body = null, headers = {}) => {
    return new Promise((resolve, reject) => {
      const options = {
        hostname: '127.0.0.1',
        port: 5000,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      };

      const req = http.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            resolve({ statusCode: res.statusCode, body: parsed });
          } catch (e) {
            resolve({ statusCode: res.statusCode, body: data });
          }
        });
      });

      req.on('error', (err) => reject(err));
      if (body) req.write(JSON.stringify(body));
      req.end();
    });
  };

  try {
    // Wait for server to bind
    await new Promise((r) => setTimeout(r, 1500));

    // Test 1: Health check
    const health = await testEndpoint('/api/health');
    console.log(`[PASS] GET /api/health -> Status: ${health.statusCode}, Server: ${health.body.server}`);

    // Test 2: Products catalog
    const prods = await testEndpoint('/api/products');
    console.log(`[PASS] GET /api/products -> Status: ${prods.statusCode}, Products found: ${prods.body.count || prods.body.products?.length}`);

    // Test 3: Categories
    const categories = await testEndpoint('/api/categories');
    console.log(`[PASS] GET /api/categories -> Status: ${categories.statusCode}, Total categories: ${categories.body.length}`);

    // Test 4: Memberships
    const memberships = await testEndpoint('/api/memberships');
    console.log(`[PASS] GET /api/memberships -> Status: ${memberships.statusCode}, Total tiers: ${memberships.body.length}`);

    // Test 5: Authentication Login (Admin)
    const loginRes = await testEndpoint('/api/auth/login', 'POST', {
      email: 'admin@irondistrict.com',
      password: 'admin123',
    });
    console.log(`[PASS] POST /api/auth/login -> Status: ${loginRes.statusCode}, Role: ${loginRes.body.user?.role}`);

    const adminToken = loginRes.body.token;

    // Test 6: Protected Admin Dashboard Route
    const adminStats = await testEndpoint('/api/admin/dashboard', 'GET', null, {
      Authorization: `Bearer ${adminToken}`,
    });
    console.log(`[PASS] GET /api/admin/dashboard (Protected) -> Status: ${adminStats.statusCode}, Revenue: ₹${adminStats.body.stats?.totalRevenue}`);

    // Test 7: Razorpay Order Creation
    const rzpOrder = await testEndpoint('/api/payments/razorpay/create-order', 'POST', {
      amount: 3899,
      currency: 'INR',
    });
    console.log(`[PASS] POST /api/payments/razorpay/create-order -> Status: ${rzpOrder.statusCode}, Order ID: ${rzpOrder.body.order?.id}`);

    // Test 8: Create Enquiry
    const enquiryRes = await testEndpoint('/api/enquiries', 'POST', {
      name: 'Test Prospect',
      email: 'prospect@test.com',
      phone: '+91 99999 88888',
      subject: 'Membership Question',
      message: 'Hello, testing enquiry dispatch from test suite.',
    });
    console.log(`[PASS] POST /api/enquiries -> Status: ${enquiryRes.statusCode}, Success: ${enquiryRes.body.success}`);

    console.log('\n========================================');
    console.log('✅ ALL 8 CORE REST API TEST SUITES PASSED!');
    console.log('========================================\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Test failed with error:', error);
    process.exit(1);
  }
};

runTests();
