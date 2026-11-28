import type { Customer, Order, OrderStatus, Service, Worker } from './api';

export const DEMO_ACCOUNTS = {
  admin: { email: 'admin@fastlaundry.demo', password: 'admin123', fullName: 'Admin Demo' },
} as const;

const now = new Date();
const dateDaysAgo = (days: number) => new Date(now.getTime() - days * 24 * 60 * 60 * 1000).toISOString();

export const demoAdmin: Worker = {
  id: 'demo-admin-1', email: DEMO_ACCOUNTS.admin.email, fullName: DEMO_ACCOUNTS.admin.fullName,
  joinDate: dateDaysAgo(365), role: 'admin',
};

export const demoServices: Service[] = [
  { id: 'service-wash', serviceName: 'Cuci', estimateTime: 60, pricePerKg: 20000, memberPoints: 10, isActive: true, createdAt: dateDaysAgo(40), updatedAt: dateDaysAgo(2) },
  { id: 'service-iron', serviceName: 'Setrika', estimateTime: 90, pricePerKg: 15000, memberPoints: 8, isActive: true, createdAt: dateDaysAgo(38), updatedAt: dateDaysAgo(2) },
  { id: 'service-dry', serviceName: 'Pengeringan', estimateTime: 45, pricePerKg: 10000, memberPoints: 5, isActive: true, createdAt: dateDaysAgo(35), updatedAt: dateDaysAgo(2) },
  { id: 'service-express', serviceName: 'Express', estimateTime: 30, pricePerKg: 30000, memberPoints: 15, isActive: true, createdAt: dateDaysAgo(20), updatedAt: dateDaysAgo(2) },
];

export const demoCustomers: Customer[] = [
  ['Andi', '081234567801'], ['Budi', '081234567802'], ['Citra', '081234567803'],
  ['Dewi', '081234567804'], ['Eko', '081234567805'], ['Fitri', '081234567806'],
  ['Gilang', '081234567807'], ['Hana', '081234567808'], ['Indra', '081234567809'],
  ['Joko', '081234567810'],
].map(([name, phone], index) => ({
  id: `customer-${index + 1}`, name, phone, memberPoints: 20 + index * 5,
  totalOrders: index % 3, registeredAt: dateDaysAgo(50 - index * 3),
  createdAt: dateDaysAgo(50 - index * 3), updatedAt: dateDaysAgo(5),
}));

const orderSeeds: Array<{ status: OrderStatus; customerIndex: number; weight: number; serviceIds: string[] }> = [
  { status: 'completed', customerIndex: 1, weight: 3, serviceIds: ['service-wash', 'service-iron'] },
  { status: 'ready', customerIndex: 0, weight: 2, serviceIds: ['service-wash'] },
  { status: 'in-progress', customerIndex: 4, weight: 5, serviceIds: ['service-wash', 'service-dry'] },
  { status: 'pending', customerIndex: 2, weight: 1.5, serviceIds: ['service-express'] },
  { status: 'pending', customerIndex: 5, weight: 3, serviceIds: ['service-iron'] },
  { status: 'cancelled', customerIndex: 3, weight: 2, serviceIds: ['service-wash'] },
];

const seededOrders: Order[] = orderSeeds.map(({ status, customerIndex, weight, serviceIds }, index) => {
  const customer = demoCustomers[customerIndex];
  const services = demoServices.filter((service) => serviceIds.includes(service.id));
  const createdAt = dateDaysAgo(index);
  return {
    id: `order-demo-${index + 1}`,
    orderNumber: `ORD-DEMO-${String(index + 1).padStart(4, '0')}`,
    customer,
    services,
    weight,
    totalPrice: services.reduce((sum, service) => sum + service.pricePerKg * weight, 0),
    estimatedCompletionTime: new Date(new Date(createdAt).getTime() + Math.max(...services.map((service) => service.estimateTime)) * 60000).toISOString(),
    status: status as OrderStatus,
    pointsEarned: services.reduce((sum, service) => sum + service.memberPoints, 0),
    createdBy: demoAdmin,
    notes: index === 2 ? 'Pisahkan pakaian putih' : undefined,
    createdAt,
    updatedAt: createdAt,
  };
});

export const mockStore = {
  currentUser: null as Worker | null,
  customers: [...demoCustomers],
  services: [...demoServices],
  orders: [...seededOrders],
  nextId: 1,
};
