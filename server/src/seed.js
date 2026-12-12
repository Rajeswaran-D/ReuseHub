import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './config/db.js';
import { User } from './models/User.js';
import { Item } from './models/Item.js';
import { ExchangeRequest } from './models/ExchangeRequest.js';
import { CommunityRequest } from './models/CommunityRequest.js';
import { Notification } from './models/Notification.js';
import { Report } from './models/Report.js';

const password = 'Campus123!';
const users = [
  {
    name: 'Aarav Mehta',
    email: 'aarav@campus.edu',
    password,
    role: 'User',
    rollNumber: 'CS23-104',
    department: 'Computer Science',
    course: 'B.Tech CSE',
    year: 'Third year',
  },
  {
    name: 'Meera Nair',
    email: 'meera@campus.edu',
    password,
    role: 'User',
    rollNumber: 'ME22-118',
    department: 'Mechanical Engineering',
    course: 'B.Tech ME',
    year: 'Fourth year',
  },
  {
    name: 'Kabir Singh',
    email: 'kabir@campus.edu',
    password,
    role: 'User',
    rollNumber: 'MA24-067',
    department: 'Mathematics',
    course: 'B.Sc Mathematics',
    year: 'Second year',
  },
  {
    name: 'Isha Kapoor',
    email: 'isha@campus.edu',
    password,
    role: 'User',
    rollNumber: 'BT23-031',
    department: 'Biotechnology',
    course: 'B.Sc Biotechnology',
    year: 'Third year',
  },
  {
    name: 'Reuse Hub Admin',
    email: 'admin@campus.edu',
    password,
    role: 'Admin',
    rollNumber: 'SA-001',
    department: 'Student Affairs',
    course: 'Administration',
    year: 'Staff',
  },
];

const seed = async () => {
  await connectDatabase(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/reuse-hub');
  await Promise.all([
    Notification.deleteMany({}),
    Report.deleteMany({}),
    ExchangeRequest.deleteMany({}),
    CommunityRequest.deleteMany({}),
    Item.deleteMany({}),
    User.deleteMany({}),
  ]);

  const createdUsers = await User.create(users);
  const [aarav, meera, kabir, isha, admin] = createdUsers;

  const items = await Item.create([
    {
      owner: aarav._id,
      name: 'Data Structures Textbook',
      description: 'Used for one semester. All chapters complete with light pencil notes.',
      category: 'Books and Education',
      condition: 'Good',
      listingType: 'Donation',
      status: 'Available',
    },
    {
      owner: meera._id,
      name: 'Desk Lamp',
      description: 'Adjustable LED study lamp, USB powered and in excellent working condition.',
      category: 'Household Items',
      condition: 'Like New',
      listingType: 'Donation',
      status: 'Available',
    },
    {
      owner: kabir._id,
      name: 'Calculus Graphing Calculator',
      description: 'Reliable scientific calculator available for exchange during the exam term.',
      category: 'Electronics',
      condition: 'Good',
      listingType: 'Exchange',
      status: 'Reserved',
    },
    {
      owner: isha._id,
      name: 'Wooden Study Chair',
      description: 'Compact wooden chair suitable for a dorm desk. Minor surface scratches.',
      category: 'Furniture',
      condition: 'Fair',
      listingType: 'Donation',
      status: 'Available',
    },
    {
      owner: meera._id,
      name: 'Campus Cricket Kit',
      description: 'Bat and protective pads for shared practice sessions.',
      category: 'Sports Equipment',
      condition: 'Good',
      listingType: 'Exchange',
      status: 'Available',
    },
    {
      owner: aarav._id,
      name: 'Winter Hoodie',
      description: 'Warm medium-size hoodie donated after finishing the winter term.',
      category: 'Clothing',
      condition: 'Like New',
      listingType: 'Donation',
      status: 'Completed',
    },
    {
      owner: kabir._id,
      name: 'DSLR Camera',
      description: 'Student-used DSLR with 18-55mm lens, charger and carry bag.',
      category: 'Electronics',
      condition: 'Good',
      listingType: 'Selling',
      price: 18500,
      status: 'Available',
    },
  ]);

  const requests = await ExchangeRequest.create([
    {
      item: items[2]._id,
      requester: meera._id,
      owner: kabir._id,
      message: 'I need it for my mathematics test this week.',
      status: 'Accepted',
    },
    {
      item: items[0]._id,
      requester: isha._id,
      owner: aarav._id,
      message: 'Could I collect this from the library tomorrow?',
      status: 'Pending',
    },
    {
      item: items[4]._id,
      requester: aarav._id,
      owner: meera._id,
      message: 'Available for a practice session this weekend?',
      status: 'Rejected',
    },
    {
      item: items[5]._id,
      requester: kabir._id,
      owner: aarav._id,
      message: 'Thank you for sharing this with the campus community.',
      status: 'Completed',
    },
  ]);

  await CommunityRequest.create([
    {
      title: 'Need a bicycle for commuting',
      description: 'Looking for a basic bicycle for the final month of the semester.',
      category: 'Sports Equipment',
      user: meera._id,
      status: 'Open',
    },
    {
      title: 'Chemistry lab coat required',
      description: 'Size medium lab coat needed for the next practical session.',
      category: 'Clothing',
      user: kabir._id,
      status: 'Open',
    },
    {
      title: 'Second monitor for project work',
      description: 'Seeking a spare monitor for a student team project in the innovation lab.',
      category: 'Electronics',
      user: isha._id,
      status: 'Open',
    },
  ]);

  await Notification.create([
    {
      recipient: aarav._id,
      type: 'NEW_REQUEST',
      title: 'New reuse request',
      message: 'Isha Kapoor requested "Data Structures Textbook"',
      relatedRequest: requests[1]._id,
    },
    {
      recipient: meera._id,
      type: 'REQUEST_ACCEPTED',
      title: 'Request accepted',
      message: 'Your request for "Calculus Graphing Calculator" was accepted',
      relatedRequest: requests[0]._id,
    },
    {
      recipient: aarav._id,
      type: 'EXCHANGE_COMPLETED',
      title: 'Exchange completed',
      message: 'Your reuse exchange for "Winter Hoodie" is complete',
      relatedRequest: requests[3]._id,
    },
  ]);

  await Report.create([
    {
      reporter: isha._id,
      item: items[3]._id,
      reason: 'Please verify the listed chair dimensions.',
      status: 'Open',
    },
  ]);

  console.log(
    `Seeded reuse-hub with ${createdUsers.length} users, ${items.length} items, ${requests.length} requests`,
  );
  await mongoose.disconnect();
};

seed().catch(async (error) => {
  console.error(error.message);
  await mongoose.disconnect();
  process.exit(1);
});
