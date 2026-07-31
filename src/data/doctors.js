/**
 * Hardcoded doctor seed data — local only, no backend.
 * `avatar` holds the initials shown inside the avatar tile.
 */
export const DEPARTMENTS = ['All', 'Cardiology', 'Neurology', 'Medicine', 'Orthopedics'];

export const doctors = [
  {
    id: 'doc-1',
    name: 'Dr. Ayesha Rahman',
    department: 'Cardiology',
    qualification: 'MBBS, FCPS (Cardiology)',
    fee: 1200,
    available: true,
    avatar: 'AR',
  },
  {
    id: 'doc-2',
    name: 'Dr. Mahmud Karim',
    department: 'Neurology',
    qualification: 'MBBS, MD (Neurology)',
    fee: 1500,
    available: true,
    avatar: 'MK',
  },
  {
    id: 'doc-3',
    name: 'Dr. Sadia Noor',
    department: 'Medicine',
    qualification: 'MBBS, FCPS (Medicine)',
    fee: 900,
    available: true,
    avatar: 'SN',
  },
  {
    id: 'doc-4',
    name: 'Dr. Tanvir Ahmed',
    department: 'Orthopedics',
    qualification: 'MBBS, MS',
    fee: 1000,
    available: false,
    avatar: 'TA',
  },
  {
    id: 'doc-5',
    name: 'Dr. Farzana Haque',
    department: 'Cardiology',
    qualification: 'MBBS, D-Card',
    fee: 1100,
    available: true,
    avatar: 'FH',
  },
  {
    id: 'doc-6',
    name: 'Dr. Imtiaz Chowdhury',
    department: 'Neurology',
    qualification: 'MBBS, FCPS (Neurology)',
    fee: 1400,
    available: false,
    avatar: 'IC',
  },
  {
    id: 'doc-7',
    name: 'Dr. Nusrat Sultana',
    department: 'Medicine',
    qualification: 'MBBS, MD (Internal Medicine)',
    fee: 950,
    available: true,
    avatar: 'NS',
  },
  {
    id: 'doc-8',
    name: 'Dr. Rafiq Islam',
    department: 'Orthopedics',
    qualification: 'MBBS, MS (Ortho)',
    fee: 1300,
    available: true,
    avatar: 'RI',
  },
];
