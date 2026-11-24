const http = require('http');

async function testFetch(url, options = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const req = http.request(
      {
        hostname: u.hostname,
        port: u.port || 3000,
        path: u.pathname + u.search,
        method: options.method || 'GET',
        headers: options.headers || {},
      },
      (res) => {
        let data = '';
        res.on('data', (chunk) => (data += chunk));
        res.on('end', () => resolve({ status: res.statusCode, data }));
      }
    );
    req.on('error', reject);
    if (options.body) {
      req.write(options.body);
    }
    req.end();
  });
}

async function run() {
  console.log('Testing FITBOWL server endpoints...');
  const routes = [
    '/',
    '/menu',
    '/menu/chia-seed-fruit-bowl',
    '/cart',
    '/checkout',
    '/about',
    '/contact',
    '/admin/login',
  ];

  for (const r of routes) {
    try {
      const res = await testFetch(`http://localhost:3000${r}`);
      console.log(`[${res.status}] ${r} -> ${res.status === 200 ? 'OK' : 'FAIL'}`);
    } catch (e) {
      console.error(`Error connecting to ${r}:`, e.message);
    }
  }

  // Test placing an order via API
  console.log('\nTesting Order Creation API (/api/orders)...');
  try {
    const orderPayload = JSON.stringify({
      customerName: 'Afsana Karim',
      customerPhone: '01711998877',
      deliveryAddress: 'House 12, Road 4, Sector 7, Uttara, Dhaka',
      deliveryAreaId: 'area-1',
      notes: 'Please ring the doorbell upon arrival',
      items: [
        {
          productId: 'prod-001', // Chia Seed Fruit Bowl
          quantity: 2,
          selectedAddOns: [
            {
              id: 'addon-pb-01',
              name: 'Peanut Butter',
              price: 50,
            },
          ],
        },
        {
          productId: 'prod-003', // Protein Energy Balls
          quantity: 1,
        },
      ],
    });

    const res = await testFetch('http://localhost:3000/api/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(orderPayload),
      },
      body: orderPayload,
    });

    console.log(`[${res.status}] /api/orders Response:`, res.data);
    const parsed = JSON.parse(res.data);
    if (parsed.success && parsed.order) {
      console.log(`✓ Order placed successfully! Order #${parsed.order.order_number}`);
      console.log(`  Subtotal: ৳${parsed.order.subtotal}`);
      console.log(`  Delivery: ৳${parsed.order.delivery_fee}`);
      console.log(`  Total: ৳${parsed.order.total_amount}`);
    }
  } catch (err) {
    console.error('Order API test failed:', err);
  }
}

// Check if server is running, if not run it
run();
