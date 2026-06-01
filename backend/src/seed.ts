import mongoose, { Schema, connect, disconnect } from 'mongoose';
import * as bcrypt from 'bcryptjs';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/roadji';

async function seed() {
  await connect(MONGODB_URI);
  console.log('Connected to MongoDB');

  // ── User Schema & Model ──────────────────────────────────────────────────────
  const userSchema = new Schema({
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true },
    role: { type: String, enum: ['CUSTOMER', 'HOST', 'ADMIN'], default: 'CUSTOMER' },
    avatar: { type: String },
    isVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: false },
  }, { timestamps: true });
  const User = mongoose.model('User', userSchema);

  // ── Vehicle Schema & Model ──────────────────────────────────────────────────
  const vehicleSchema = new Schema({
    hostId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, enum: ['car', 'bike', 'scooter', 'auto'], required: true },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    registrationNumber: { type: String, required: true, unique: true },
    images: { type: [String], default: [] },
    pricePerDay: { type: Number, required: true, min: 0 },
    pricePerHour: { type: Number },
    location: {
      city: String, area: String, address: String,
      coordinates: { lat: Number, lng: Number },
    },
    features: { type: [String], default: [] },
    description: { type: String },
    status: { type: String, enum: ['active', 'inactive', 'maintenance'], default: 'active' },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    totalBookings: { type: Number, default: 0 },
  }, { timestamps: true });
  vehicleSchema.index({ category: 1, status: 1 });
  vehicleSchema.index({ hostId: 1 });
  vehicleSchema.index({ 'location.city': 1 });
  vehicleSchema.index({ pricePerDay: 1 });
  const Vehicle = mongoose.model('Vehicle', vehicleSchema);

  // ── Booking Schema & Model ──────────────────────────────────────────────────
  const bookingSchema = new Schema({
    vehicleId: { type: Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    hostId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    startTime: { type: String, required: true },
    endTime: { type: String, required: true },
    pickupLocation: { type: String, required: true },
    dropLocation: { type: String },
    totalDays: { type: Number, required: true },
    basePrice: { type: Number, required: true },
    platformFee: { type: Number, required: true },
    totalPrice: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'confirmed', 'ongoing', 'completed', 'cancelled'], default: 'pending' },
    paymentStatus: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending' },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
  }, { timestamps: true });
  bookingSchema.index({ vehicleId: 1 });
  bookingSchema.index({ customerId: 1 });
  bookingSchema.index({ hostId: 1 });
  const Booking = mongoose.model('Booking', bookingSchema);

  // ── Earning Schema & Model ──────────────────────────────────────────────────
  const earningSchema = new Schema({
    hostId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    bookingId: { type: Schema.Types.ObjectId, ref: 'Booking', required: true },
    grossAmount: { type: Number, required: true },
    platformFee: { type: Number, required: true },
    taxAmount: { type: Number, default: 0 },
    netAmount: { type: Number, required: true },
    status: { type: String, enum: ['pending', 'credited', 'withdrawn'], default: 'pending' },
  }, { timestamps: true });
  earningSchema.index({ hostId: 1 });
  earningSchema.index({ status: 1 });
  const Earning = mongoose.model('Earning', earningSchema);

  // ══ Clear existing data ═══════════════════════════════════════════════════════
  await User.deleteMany({});
  await Vehicle.deleteMany({});
  await Booking.deleteMany({});
  await Earning.deleteMany({});
  console.log('Cleared existing data');

  // ══ Create Users ════════════════════════════════════════════════════════════
  const adminPassword = await bcrypt.hash('admin123', 10);
  const hostPassword = await bcrypt.hash('host123', 10);
  const customerPassword = await bcrypt.hash('customer123', 10);

  const [admin, host, customer, host2] = await Promise.all([
    User.create({ email: 'admin@roadji.com', password: adminPassword, name: 'Roadji Admin', phone: '9876543210', role: 'ADMIN', isVerified: true }),
    User.create({ email: 'host@roadji.com', password: hostPassword, name: 'Rajesh Kumar', phone: '9876543211', role: 'HOST', isVerified: true }),
    User.create({ email: 'customer@roadji.com', password: customerPassword, name: 'Priya Sharma', phone: '9876543212', role: 'CUSTOMER', isVerified: true }),
    User.create({ email: 'host2@roadji.com', password: hostPassword, name: 'Anil Debnath', phone: '9876543213', role: 'HOST', isVerified: true }),
  ]);
  console.log(`Created 4 users: admin, host, host2, customer`);

  // ══ Create Vehicles ════════════════════════════════════════════════════════════
  const vehicles = await Vehicle.insertMany([
    {
      hostId: host._id,
      title: 'Maruti Swift Dzire',
      category: 'car', brand: 'Maruti', model: 'Swift Dzire', year: 2023,
      registrationNumber: 'BR-01-AB-1234',
      images: ['https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80'],
      pricePerDay: 2500, pricePerHour: 300,
      location: { city: 'Agartala', area: 'Battal', address: 'Battal, Agartala, Tripura' },
      features: ['AC', 'Music System', 'Power Steering', 'Central Lock', 'Airbags'],
      status: 'active', rating: 4.8, totalBookings: 12,
    },
    {
      hostId: host._id,
      title: 'Honda Activa 6G',
      category: 'scooter', brand: 'Honda', model: 'Activa 6G', year: 2024,
      registrationNumber: 'BR-01-CD-5678',
      images: ['https://images.unsplash.com/photo-1558981403-c5f9899a0bc2?w=800&q=80'],
      pricePerDay: 500, pricePerHour: 80,
      location: { city: 'Agartala', area: 'Krishnanagar', address: 'Krishnanagar, Agartala' },
      features: ['BS6', 'LED Headlight', 'Digital Console'],
      status: 'active', rating: 4.5, totalBookings: 28,
    },
    {
      hostId: host._id,
      title: 'Royal Enfield Classic 350',
      category: 'bike', brand: 'Royal Enfield', model: 'Classic 350', year: 2023,
      registrationNumber: 'BR-01-EF-9012',
      images: ['https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?w=800&q=80'],
      pricePerDay: 1200, pricePerHour: 150,
      location: { city: 'Agartala', area: 'College Tilla', address: 'College Tilla, Agartala' },
      features: ['ABS', 'Analogue Console', 'Spoke Wheels'],
      status: 'active', rating: 4.9, totalBookings: 45,
    },
    {
      hostId: host._id,
      title: 'Tata Tiago',
      category: 'car', brand: 'Tata', model: 'Tiago', year: 2022,
      registrationNumber: 'BR-01-GH-3456',
      images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80'],
      pricePerDay: 1800, pricePerHour: 220,
      location: { city: 'Agartala', area: 'Math Chowmani', address: 'Math Chowmani, Agartala' },
      features: ['AC', 'Music System', 'Power Windows', 'Reverse Camera'],
      status: 'active', rating: 4.6, totalBookings: 8,
    },
    {
      hostId: host._id,
      title: 'TVS Jupiter',
      category: 'scooter', brand: 'TVS', model: 'Jupiter', year: 2024,
      registrationNumber: 'BR-01-IJ-7890',
      images: ['https://images.unsplash.com/photo-1558981403-c5f9899a0bc2?w=800&q=80'],
      pricePerDay: 450, pricePerHour: 70,
      location: { city: 'Agartala', area: 'Battal', address: 'Battal, Agartala' },
      features: ['BS6', 'External Fuel Cap', 'LED DRL'],
      status: 'active', rating: 4.3, totalBookings: 15,
    },
    {
      hostId: host2._id,
      title: 'Hyundai Creta',
      category: 'car', brand: 'Hyundai', model: 'Creta', year: 2024,
      registrationNumber: 'BR-01-KL-2468',
      images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80'],
      pricePerDay: 4500, pricePerHour: 550,
      location: { city: 'Agartala', area: 'Airport Road', address: 'Near Agartala Airport' },
      features: ['AC', 'Touchscreen', 'Sunroof', 'Reverse Camera', 'Cruise Control', 'Airbags'],
      status: 'active', rating: 4.7, totalBookings: 22,
    },
    {
      hostId: host2._id,
      title: 'Yamaha FZ-S',
      category: 'bike', brand: 'Yamaha', model: 'FZ-S', year: 2023,
      registrationNumber: 'BR-01-MN-1357',
      images: ['https://images.unsplash.com/photo-1558981408-db0ecd8a1ee4?w=800&q=80'],
      pricePerDay: 800, pricePerHour: 100,
      location: { city: 'Agartala', area: 'Battal', address: 'Battal, Agartala' },
      features: ['LED Headlight', 'Digital Console', 'USB Charging'],
      status: 'active', rating: 4.4, totalBookings: 18,
    },
  ]);
  console.log(`Created ${vehicles.length} vehicles`);

  // ══ Create Bookings ═══════════════════════════════════════════════════════════
  const bookings = await Booking.insertMany([
    {
      vehicleId: vehicles[0]._id,
      customerId: customer._id,
      hostId: host._id,
      startDate: new Date('2026-05-20'),
      endDate: new Date('2026-05-23'),
      startTime: '10:00', endTime: '10:00',
      pickupLocation: 'Battal, Agartala',
      totalDays: 3, basePrice: 7500, platformFee: 750, totalPrice: 8250,
      status: 'completed', paymentStatus: 'completed',
    },
    {
      vehicleId: vehicles[2]._id,
      customerId: customer._id,
      hostId: host._id,
      startDate: new Date('2026-05-25'),
      endDate: new Date('2026-05-26'),
      startTime: '09:00', endTime: '21:00',
      pickupLocation: 'College Tilla, Agartala',
      totalDays: 1, basePrice: 1200, platformFee: 120, totalPrice: 1320,
      status: 'confirmed', paymentStatus: 'completed',
    },
    {
      vehicleId: vehicles[5]._id,
      customerId: customer._id,
      hostId: host2._id,
      startDate: new Date('2026-05-28'),
      endDate: new Date('2026-05-30'),
      startTime: '08:00', endTime: '20:00',
      pickupLocation: 'Near Agartala Airport',
      totalDays: 2, basePrice: 9000, platformFee: 900, totalPrice: 9900,
      status: 'pending', paymentStatus: 'pending',
    },
  ]);
  console.log(`Created ${bookings.length} bookings`);

  // ══ Create Earnings ═══════════════════════════════════════════════════════════
  await Earning.insertMany([
    {
      hostId: host._id, bookingId: bookings[0]._id,
      grossAmount: 7500, platformFee: 750, netAmount: 6750,
      status: 'credited',
    },
    {
      hostId: host._id, bookingId: bookings[1]._id,
      grossAmount: 1200, platformFee: 120, netAmount: 1080,
      status: 'pending',
    },
  ]);
  console.log('Created earnings records');

  // ══ Summary ══════════════════════════════════════════════════════════════════
  console.log('\n----------------------------------------');
  console.log('Seed complete!\n');
  console.log('Test Accounts (password: the one you see below):');
  console.log('  Admin:    admin@roadji.com  / admin123');
  console.log('  Host:     host@roadji.com   / host123');
  console.log
  console.log('  Host 2:   host2@roadji.com  / host123');
  console.log('  Customer: customer@roadji.com / customer123');('  Customer: customer@roadji.com / customer123');
  console.log('----------------------------------------');

  await disconnect();
}

seed().catch(err => { console.error(err); process.exit(1); });