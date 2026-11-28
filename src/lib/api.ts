interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Worker {
  id: string;
  email: string;
  fullName: string;
  joinDate: string;
  role?: 'admin' | 'worker';
}

export interface LoginResponse {
  user: Worker;
  token: string;
  exp: number;
}

export interface Service {
  id: string;
  serviceName: string;
  estimateTime: number;
  pricePerKg: number;
  memberPoints: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  memberPoints: number;
  totalOrders: number;
  registeredAt: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderStatus = 'pending' | 'in-progress' | 'ready' | 'completed' | 'cancelled';

export interface Order {
  id: string;
  orderNumber: string;
  customer: string | Customer;
  services: (string | Service)[];
  weight: number;
  totalPrice: number;
  estimatedCompletionTime: string;
  status: OrderStatus;
  pointsEarned: number;
  createdBy?: string | Worker;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderInput {
  customer: string;
  services: string[];
  weight: number;
  notes?: string;
}

export interface CreateCustomerInput {
  name: string;
  phone: string;
}

class ApiClient {
  private getStore() {
    return import('./mockStore').then(({ mockStore }) => mockStore);
  }

  // Authentication
  async loginWorker(credentials: LoginCredentials): Promise<ApiResponse<LoginResponse>> {
    const [{ DEMO_ACCOUNTS, demoAdmin }, store] = await Promise.all([
      import('./mockStore'), this.getStore(),
    ]);
    const email = credentials.email.trim().toLowerCase();
    const account = Object.values(DEMO_ACCOUNTS).find((demo) =>
      demo.email === email && demo.password === credentials.password
    );
    if (!account) return { error: 'Email atau password demo tidak valid.' };
    store.currentUser = demoAdmin;
    return { data: { user: store.currentUser, token: 'demo-session', exp: Math.floor(Date.now() / 1000) + 8 * 60 * 60 } };
  }

  async logoutWorker(): Promise<ApiResponse<{ message: string }>> {
    const store = await this.getStore();
    store.currentUser = null;
    return { data: { message: 'Logout berhasil.' } };
  }

  async getCurrentWorker(): Promise<ApiResponse<{ user: Worker }>> {
    const store = await this.getStore();
    return store.currentUser
      ? { data: { user: store.currentUser } }
      : { error: 'Belum login.' };
  }

  // Orders
  async getOrders(params?: {
    status?: OrderStatus;
    limit?: number;
    page?: number;
    sort?: string;
    customerSearch?: string;
  }): Promise<ApiResponse<{ docs: Order[]; totalDocs: number; limit: number; page: number; totalPages: number }>> {
    const store = await this.getStore();
    let docs = [...store.orders];
    if (params?.status) docs = docs.filter((order) => order.status === params.status);
    if (params?.customerSearch) {
      const query = params.customerSearch.toLowerCase();
      docs = docs.filter((order) => {
        const customer = typeof order.customer === 'string' ? undefined : order.customer;
        return order.orderNumber.toLowerCase().includes(query)
          || customer?.name.toLowerCase().includes(query)
          || customer?.phone.includes(query);
      });
    }
    docs.sort((a, b) => {
      const order = params?.sort?.startsWith('-') ? -1 : 1;
      const getSortDate = (item: Order) => new Date(
        params?.sort?.includes('estimatedCompletionTime') ? item.estimatedCompletionTime : item.createdAt
      ).getTime();
      return (getSortDate(a) - getSortDate(b)) * order;
    });
    const totalDocs = docs.length;
    const limit = params?.limit || totalDocs || 1;
    const page = params?.page || 1;
    docs = docs.slice((page - 1) * limit, page * limit);
    return { data: { docs, totalDocs, limit, page, totalPages: Math.ceil(totalDocs / limit) } };
  }

  async getOrderById(id: string): Promise<ApiResponse<Order>> {
    const store = await this.getStore();
    const order = store.orders.find((item) => item.id === id);
    return order ? { data: order } : { error: 'Order tidak ditemukan.' };
  }

  async createOrder(orderData: CreateOrderInput): Promise<ApiResponse<{ doc: Order }>> {
    const store = await this.getStore();
    const customer = store.customers.find((item) => item.id === orderData.customer);
    const services = store.services.filter((item) => orderData.services.includes(item.id) && item.isActive);
    if (!customer || services.length === 0) return { error: 'Pelanggan atau layanan tidak ditemukan.' };
    const createdAt = new Date().toISOString();
    const id = store.nextId++;
    const order: Order = {
      id: `order-${id}`,
      orderNumber: `ORD-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}-${String(id).padStart(4, '0')}`,
      customer,
      services,
      weight: orderData.weight,
      totalPrice: services.reduce((sum, service) => sum + service.pricePerKg * orderData.weight, 0),
      estimatedCompletionTime: new Date(Date.now() + Math.max(...services.map((service) => service.estimateTime)) * 60000).toISOString(),
      status: 'pending',
      pointsEarned: services.reduce((sum, service) => sum + service.memberPoints, 0),
      createdBy: store.currentUser || undefined,
      notes: orderData.notes,
      createdAt,
      updatedAt: createdAt,
    };
    store.orders.unshift(order);
    customer.totalOrders += 1;
    customer.memberPoints += order.pointsEarned;
    customer.updatedAt = createdAt;
    return { data: { doc: order } };
  }

  async updateOrderStatus(id: string, status: OrderStatus): Promise<ApiResponse<{ doc: Order }>> {
    const store = await this.getStore();
    const order = store.orders.find((item) => item.id === id);
    if (!order) return { error: 'Order tidak ditemukan.' };
    order.status = status;
    order.updatedAt = new Date().toISOString();
    return { data: { doc: order } };
  }

  // Customers
  async searchCustomerByPhone(phone: string): Promise<ApiResponse<{ docs: Customer[] }>> {
    const store = await this.getStore();
    return { data: { docs: store.customers.filter((customer) => customer.phone === phone) } };
  }

  async searchCustomersByPhonePrefix(phonePrefix: string): Promise<ApiResponse<{ docs: Customer[] }>> {
    const store = await this.getStore();
    return { data: { docs: store.customers.filter((customer) => customer.phone.includes(phonePrefix)).slice(0, 10) } };
  }

  async createCustomer(customerData: CreateCustomerInput): Promise<ApiResponse<{ doc: Customer }>> {
    const store = await this.getStore();
    const existing = store.customers.find((customer) => customer.phone === customerData.phone);
    if (existing) return { error: 'Nomor telepon pelanggan sudah terdaftar.' };
    const createdAt = new Date().toISOString();
    const customer: Customer = {
      id: `customer-${store.nextId++}`, name: customerData.name, phone: customerData.phone,
      memberPoints: 0, totalOrders: 0, registeredAt: createdAt, createdAt, updatedAt: createdAt,
    };
    store.customers.unshift(customer);
    return { data: { doc: customer } };
  }

  // Services
  async getServices(): Promise<ApiResponse<{ docs: Service[] }>> {
    const store = await this.getStore();
    return { data: { docs: store.services.filter((service) => service.isActive) } };
  }
}

export const api = new ApiClient();
