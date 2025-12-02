// Mock data for demo mode
const mockHalls = [
    {
        _id: '1',
        name: 'Ambedkar Hall (Seminar Hall)',
        capacity: 150,
        facilities: ['Projector', 'Sound System', 'AC', 'Podium'],
        description: 'Main seminar hall for academic events and conferences',
        isActive: true
    },
    {
        _id: '2',
        name: 'PTA Hall',
        capacity: 200,
        facilities: ['Stage', 'Sound System', 'AC', 'Green Room'],
        description: 'Large hall for parent-teacher meetings and cultural events',
        isActive: true
    },
    {
        _id: '3',
        name: 'APJ Abdul Kalam Hall (Exam Hall)',
        capacity: 300,
        facilities: ['Desks', 'Chairs', 'Fans', 'CCTV'],
        description: 'Spacious examination hall',
        isActive: true
    },
    {
        _id: '4',
        name: 'Jubilee Hall',
        capacity: 500,
        facilities: ['Stage', 'Sound System', 'Lighting', 'AC', 'Green Room'],
        description: 'Premier auditorium for major events and celebrations',
        isActive: true
    },
    {
        _id: '5',
        name: 'Activity Hall',
        capacity: 100,
        facilities: ['Open Space', 'Sound System', 'Fans'],
        description: 'Multi-purpose hall for student activities and workshops',
        isActive: true
    },
    {
        _id: '6',
        name: 'Sukumar Azhikode Hall',
        capacity: 120,
        facilities: ['Projector', 'Sound System', 'AC', 'Whiteboard'],
        description: 'Hall for academic seminars and guest lectures',
        isActive: true
    },
    {
        _id: '7',
        name: 'Shepherd Hall',
        capacity: 80,
        facilities: ['Projector', 'Sound System', 'Whiteboard', 'AC'],
        description: 'Intimate hall for small group meetings and presentations',
        isActive: true
    }
];

const mockBookings = [
    {
        _id: 'demo1',
        programName: 'Tech Fest 2025',
        coordinatorName: 'John Doe',
        department: 'Computer Science',
        phone: '9876543210',
        email: 'john@example.com',
        hall: mockHalls[3],
        date: new Date('2025-12-15'),
        timeSlot: { from: '09:00', to: '17:00' },
        requirements: {
            wirelessMic: true,
            wiredMic: false,
            internet: true,
            acNonAc: 'AC'
        },
        images: [],
        status: 'Pending',
        createdAt: new Date('2025-11-20'),
        updatedAt: new Date('2025-11-20')
    },
    {
        _id: 'demo2',
        programName: 'Annual Day Celebration',
        coordinatorName: 'Jane Smith',
        department: 'Arts',
        phone: '9876543211',
        email: 'jane@example.com',
        hall: mockHalls[3],
        date: new Date('2025-12-20'),
        timeSlot: { from: '14:00', to: '18:00' },
        requirements: {
            wirelessMic: true,
            wiredMic: true,
            internet: false,
            acNonAc: 'AC'
        },
        images: [],
        status: 'Accepted',
        createdAt: new Date('2025-11-18'),
        updatedAt: new Date('2025-11-19')
    },
    {
        _id: 'demo3',
        programName: 'Department Seminar',
        coordinatorName: 'Mike Johnson',
        department: 'Physics',
        phone: '9876543212',
        email: 'mike@example.com',
        hall: mockHalls[0],
        date: new Date('2025-12-10'),
        timeSlot: { from: '10:00', to: '13:00' },
        requirements: {
            wirelessMic: true,
            wiredMic: false,
            internet: true,
            acNonAc: 'AC'
        },
        images: [],
        status: 'Rejected',
        rejectionReason: 'Hall already booked for another event',
        createdAt: new Date('2025-11-15'),
        updatedAt: new Date('2025-11-16')
    }
];

const mockAdmin = {
    _id: 'admin1',
    username: 'admin',
    email: 'admin@devagiricollege.org',
    password: '$2a$10$demoHashedPassword', // This is just for demo
    role: 'admin'
};

module.exports = {
    mockHalls,
    mockBookings,
    mockAdmin
};
