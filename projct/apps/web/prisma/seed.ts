import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, 'sha512').toString('hex');
  return `${salt}:${hash}`;
}

async function main() {
  console.log('Seeding database...');

  // Clean existing data
  await prisma.wishlist.deleteMany({});
  await prisma.orderItem.deleteMany({});
  await prisma.order.deleteMany({});
  await prisma.address.deleteMany({});
  await prisma.product.deleteMany({});
  await prisma.user.deleteMany({});

  // 1. Create Users
  const ownerPasswordHash = hashPassword('admin123');
  const customerPasswordHash = hashPassword('password123');

  const owner = await prisma.user.create({
    data: {
      name: 'Antigravity Owner',
      email: 'owner@antigravity.store',
      phone: '+919876543210',
      passwordHash: ownerPasswordHash,
      role: 'OWNER',
    },
  });

  const customer1 = await prisma.user.create({
    data: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      phone: '+919876543211',
      passwordHash: customerPasswordHash,
      role: 'CUSTOMER',
    },
  });

  const customer2 = await prisma.user.create({
    data: {
      name: 'Bob Smith',
      email: 'bob@example.com',
      phone: '+919876543212',
      passwordHash: customerPasswordHash,
      role: 'CUSTOMER',
    },
  });

  const customer3 = await prisma.user.create({
    data: {
      name: 'Charlie Davis',
      email: 'charlie@example.com',
      phone: '+919876543213',
      passwordHash: customerPasswordHash,
      role: 'CUSTOMER',
    },
  });

  console.log('Users created:', { owner: owner.email, customers: [customer1.email, customer2.email, customer3.email] });

  // 2. Create Addresses
  const address1 = await prisma.address.create({
    data: {
      userId: customer1.id,
      label: 'Home',
      line1: '123 Skyline Apartments',
      line2: 'Jubilee Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500033',
      isDefault: true,
    },
  });

  const address2 = await prisma.address.create({
    data: {
      userId: customer2.id,
      label: 'Work',
      line1: 'Tech Park Block C',
      line2: 'Gachibowli',
      city: 'Hyderabad',
      state: 'Telangana',
      pincode: '500032',
      isDefault: true,
    },
  });

  // 3. Create Products
  const productsData = [
    // Accessories
    {
      name: 'Gravity Anti-Theft Backpack',
      sku: 'AG-BP-001',
      slug: 'gravity-backpack',
      description: 'Ergonomic weight-reduction backpack with anti-gravity suspension strap system. Distributes load weight to reduce strain on shoulders and back by up to 30%. Built-in USB charging port, waterproof fabric, and hidden pockets.',
      category: 'Accessories',
      brand: 'Antigravity',
      price: 4999.0,
      discountPrice: 4299.0,
      stock: 25,
      lowStockAt: 5,
      images: JSON.stringify(['/images/backpack-1.jpg', '/images/backpack-2.jpg']),
      featured: true,
      active: true,
      rating: 4.8,
      reviewCount: 34,
    },
    {
      name: 'Levitating Magnetic Desk Lamp',
      sku: 'AG-LP-002',
      slug: 'levitating-lamp',
      description: 'Sleek, touch-controlled wooden lamp with a floating bulb mechanism suspended in mid-air. Powered wirelessly through magnetic induction. A stunning, premium aesthetic piece for home and workspace.',
      category: 'Accessories',
      brand: 'Antigravity Space',
      price: 8999.0,
      discountPrice: 7999.0,
      stock: 12,
      lowStockAt: 3,
      images: JSON.stringify(['/images/lamp-1.jpg']),
      featured: true,
      active: true,
      rating: 4.6,
      reviewCount: 18,
    },
    {
      name: 'Mag-Float Hover Pen',
      sku: 'AG-PN-003',
      slug: 'hover-pen',
      description: 'Elegant executive writing instrument that stands vertically in its magnetic base, floating and spinning without touching. Executive design in anodized aluminum. Refillable and writes smoothly.',
      category: 'Accessories',
      brand: 'Antigravity',
      price: 2499.0,
      discountPrice: 1999.0,
      stock: 4, // Low stock test
      lowStockAt: 5,
      images: JSON.stringify(['/images/pen-1.jpg']),
      featured: false,
      active: true,
      rating: 4.5,
      reviewCount: 22,
    },

    // Apparel
    {
      name: 'Zero-G Tech Fleece Hoodie',
      sku: 'AG-HD-101',
      slug: 'zero-g-hoodie',
      description: 'Ultra-lightweight thermal fleece engineered for maximum range of movement. Features structured spacers, zippered tech-pouches, and adjustable magnetic hood pullers. Keeps you warm without bulk.',
      category: 'Apparel',
      brand: 'Antigravity Wear',
      price: 3499.0,
      discountPrice: 2999.0,
      stock: 30,
      lowStockAt: 8,
      images: JSON.stringify(['/images/hoodie-1.jpg', '/images/hoodie-2.jpg']),
      featured: true,
      active: true,
      rating: 4.7,
      reviewCount: 45,
    },
    {
      name: 'Lunar Compression Running Tee',
      sku: 'AG-TE-102',
      slug: 'lunar-tee',
      description: 'Premium moisture-wicking compression top with responsive fiber technology. Speeds up blood flow and recovery times. Anti-odor silver mesh venting along the spine.',
      category: 'Apparel',
      brand: 'Antigravity Wear',
      price: 1899.0,
      discountPrice: null,
      stock: 50,
      lowStockAt: 10,
      images: JSON.stringify(['/images/tee-1.jpg']),
      featured: false,
      active: true,
      rating: 4.3,
      reviewCount: 12,
    },
    {
      name: 'Nebula Snapback Cap',
      sku: 'AG-CP-103',
      slug: 'nebula-cap',
      description: 'Anodized buckle strapback cap with premium embroidered Antigravity logo. Laser-cut side panels for ultimate airflow and mesh cooling.',
      category: 'Apparel',
      brand: 'Antigravity Wear',
      price: 999.0,
      discountPrice: 899.0,
      stock: 2, // Low stock test
      lowStockAt: 5,
      images: JSON.stringify(['/images/cap-1.jpg']),
      featured: false,
      active: true,
      rating: 4.4,
      reviewCount: 8,
    },

    // Footwear
    {
      name: 'CloudStride Air Sneakers',
      sku: 'AG-SN-201',
      slug: 'cloudstride-sneakers',
      description: 'Our flagship footwear line featuring micro-cellular gas chamber cushions. Gives a bouncing feel with every step. Seamless knit upper provides customized glove-like fit.',
      category: 'Footwear',
      brand: 'Antigravity Footwear',
      price: 6999.0,
      discountPrice: 5999.0,
      stock: 18,
      lowStockAt: 4,
      images: JSON.stringify(['/images/sneakers-1.jpg', '/images/sneakers-2.jpg']),
      featured: true,
      active: true,
      rating: 4.9,
      reviewCount: 61,
    },
    {
      name: 'Hydro-Bounce Recover Sandals',
      sku: 'AG-SD-202',
      slug: 'hydro-bounce-sandals',
      description: 'Extremely soft recovery slides designed to soothe feet after intense runs. Textured dual-density footbed with arches support and skid-free outsole.',
      category: 'Footwear',
      brand: 'Antigravity Footwear',
      price: 1999.0,
      discountPrice: 1799.0,
      stock: 0, // Out of stock test
      lowStockAt: 3,
      images: JSON.stringify(['/images/sandals-1.jpg']),
      featured: false,
      active: true,
      rating: 4.2,
      reviewCount: 20,
    },

    // Gadgets
    {
      name: 'Orbit Levitating Wireless Speaker',
      sku: 'AG-SP-301',
      slug: 'orbit-speaker',
      description: '360 degree sound projection speaker that floats above a magnetic base. Dynamic LEDs change color to match the rhythm. Fully waterproof design with 12 hour battery life.',
      category: 'Gadgets',
      brand: 'Antigravity Audio',
      price: 12999.0,
      discountPrice: 10999.0,
      stock: 8,
      lowStockAt: 3,
      images: JSON.stringify(['/images/speaker-1.jpg']),
      featured: true,
      active: true,
      rating: 4.7,
      reviewCount: 15,
    },
    {
      name: 'Gyro-Spin Camera Stabilizer',
      sku: 'AG-ST-302',
      slug: 'gyro-stabilizer',
      description: 'Handheld 3-axis gimbal for smartphones and cameras. Active real-time balancing algorithm offers cinematic stability. Easy control joystick and Bluetooth remote tracking.',
      category: 'Gadgets',
      brand: 'Antigravity Tech',
      price: 9999.0,
      discountPrice: 8999.0,
      stock: 15,
      lowStockAt: 3,
      images: JSON.stringify(['/images/stabilizer-1.jpg']),
      featured: false,
      active: true,
      rating: 4.5,
      reviewCount: 29,
    },
    {
      name: 'Anti-G Drone Quadcopter',
      sku: 'AG-DR-303',
      slug: 'anti-g-drone',
      description: 'Folding drone with optical flow obstacle avoidance sensors. Auto-altitude hover and GPS-enabled return home. Captures 4K ultra-sharp HDR videos.',
      category: 'Gadgets',
      brand: 'Antigravity Tech',
      price: 15999.0,
      discountPrice: 13999.0,
      stock: 6,
      lowStockAt: 2,
      images: JSON.stringify(['/images/drone-1.jpg']),
      featured: true,
      active: true,
      rating: 4.6,
      reviewCount: 27,
    },
    {
      name: 'Kinetic Motion Desktop Toy',
      sku: 'AG-TY-304',
      slug: 'kinetic-desktop-toy',
      description: 'Hypnotic double-pendulum perpetual motion toy in carbon fiber and stainless steel. Spins in chaotic, unpredictable paths.',
      category: 'Gadgets',
      brand: 'Antigravity Space',
      price: 1499.0,
      discountPrice: 1299.0,
      stock: 1, // Low stock test
      lowStockAt: 3,
      images: JSON.stringify(['/images/toy-1.jpg']),
      featured: false,
      active: true,
      rating: 4.4,
      reviewCount: 14,
    },
  ];

  const dbProducts = [];
  for (const prod of productsData) {
    const dbProd = await prisma.product.create({
      data: prod,
    });
    dbProducts.push(dbProd);
  }
  console.log(`Created ${dbProducts.length} sample products.`);

  // 4. Create Sample Orders
  const order1 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-1001',
      userId: customer1.id,
      status: 'DELIVERED',
      totalAmount: 7298.0,
      addressId: address1.id,
      paymentId: 'pay_mock1001',
      paymentMethod: 'ONLINE',
      createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
      updatedAt: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
      items: {
        create: [
          {
            productId: dbProducts[0].id, // Backpack: 4299
            quantity: 1,
            priceAtTime: 4299.0,
          },
          {
            productId: dbProducts[3].id, // Hoodie: 2999
            quantity: 1,
            priceAtTime: 2999.0,
          },
        ],
      },
    },
  });

  const order2 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-1002',
      userId: customer2.id,
      status: 'PENDING',
      totalAmount: 1999.0,
      addressId: address2.id,
      paymentId: null,
      paymentMethod: 'COD',
      createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      items: {
        create: [
          {
            productId: dbProducts[2].id, // Hover Pen: 1999
            quantity: 1,
            priceAtTime: 1999.0,
          },
        ],
      },
    },
  });

  const order3 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-1003',
      userId: customer1.id,
      status: 'CONFIRMED',
      totalAmount: 5999.0,
      addressId: address1.id,
      paymentId: 'pay_mock1003',
      paymentMethod: 'ONLINE',
      createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      items: {
        create: [
          {
            productId: dbProducts[6].id, // Sneakers: 5999
            quantity: 1,
            priceAtTime: 5999.0,
          },
        ],
      },
    },
  });

  const order4 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-1004',
      userId: customer3.id,
      status: 'DISPATCHED',
      totalAmount: 13999.0,
      addressId: address1.id, // using customer 1 address as fallback for customer 3
      paymentId: 'pay_mock1004',
      paymentMethod: 'ONLINE',
      createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      items: {
        create: [
          {
            productId: dbProducts[10].id, // Drone: 13999
            quantity: 1,
            priceAtTime: 13999.0,
          },
        ],
      },
    },
  });

  const order5 = await prisma.order.create({
    data: {
      orderNumber: 'ORD-1005',
      userId: customer2.id,
      status: 'CANCELLED',
      totalAmount: 1899.0,
      addressId: address2.id,
      paymentId: 'pay_mock1005',
      paymentMethod: 'ONLINE',
      createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
      items: {
        create: [
          {
            productId: dbProducts[4].id, // Running Tee: 1899
            quantity: 1,
            priceAtTime: 1899.0,
          },
        ],
      },
    },
  });

  console.log('Sample orders created successfully.');

  // 5. Create wishlists
  await prisma.wishlist.create({
    data: {
      userId: customer1.id,
      productId: dbProducts[1].id, // Lamp
    },
  });
  await prisma.wishlist.create({
    data: {
      userId: customer1.id,
      productId: dbProducts[8].id, // Speaker
    },
  });
  await prisma.wishlist.create({
    data: {
      userId: customer2.id,
      productId: dbProducts[0].id, // Backpack
    },
  });

  console.log('Wishlists populated.');
  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
