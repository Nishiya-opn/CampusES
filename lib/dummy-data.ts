export interface Program {
    id: string;
    college_id: string;
    program_name: string;
    degree_type: string;
    duration: string;
}

export interface College {
    id: string;
    name: string;
    location: string;
    description: string;
    contact_email: string;
    contact_phone: string;
    website: string;
    address: string;
    image_url: string;
    created_at: string;
    programs: Program[];
}

export const DUMMY_COLLEGES: College[] = [
    {
        id: '1',
        name: 'Tech Institute of Innovation',
        location: 'Bangalore, India',
        description: 'A leading technical university focused on AI and Robotics.',
        contact_email: 'admissions@tii.edu',
        contact_phone: '+91 80 1234 5678',
        website: 'https://tii.edu',
        address: '123 Tech Park, Electronic City, Bangalore 560100',
        image_url: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1000&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        programs: [
            { id: 'p1', college_id: '1', program_name: 'Computer Science', degree_type: 'B.Tech', duration: '4 Years' },
            { id: 'p2', college_id: '1', program_name: 'Artificial Intelligence', degree_type: 'M.Tech', duration: '2 Years' }
        ]
    },
    {
        id: '2',
        name: 'Stanford Global University',
        location: 'California, USA',
        description: 'Renowned for its excellence in business and engineering.',
        contact_email: 'contact@stanford.edu',
        contact_phone: '+1 650 723 2300',
        website: 'https://stanford.edu',
        address: '450 Serra Mall, Stanford, CA 94305',
        image_url: 'https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=1000&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        programs: [
            { id: 'p3', college_id: '2', program_name: 'Business Administration', degree_type: 'MBA', duration: '2 Years' },
            { id: 'p4', college_id: '2', program_name: 'Mechanical Engineering', degree_type: 'B.S.', duration: '4 Years' }
        ]
    },
    {
        id: '3',
        name: 'Oxford Scholars Academy',
        location: 'Oxford, UK',
        description: 'A historic institution with a focus on humanities and natural sciences.',
        contact_email: 'info@oxford.ac.uk',
        contact_phone: '+44 1865 270000',
        website: 'https://ox.ac.uk',
        address: 'Wellington Square, Oxford OX1 2JD',
        image_url: 'https://images.unsplash.com/photo-1523050853063-913a6e04406f?q=80&w=1000&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        programs: [
            { id: 'p5', college_id: '3', program_name: 'English Literature', degree_type: 'B.A.', duration: '3 Years' },
            { id: 'p6', college_id: '3', program_name: 'Theoretical Physics', degree_type: 'Ph.D.', duration: '5 Years' }
        ]
    },
    {
        id: '4',
        name: 'Mumbai Medical College',
        location: 'Mumbai, India',
        description: 'Top-tier medical education and research facility.',
        contact_email: 'admin@mmc.edu.in',
        contact_phone: '+91 22 8765 4321',
        website: 'https://mmc.edu.in',
        address: 'Marine Drive, Mumbai 400020',
        image_url: 'https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?q=80&w=1000&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        programs: [
            { id: 'p7', college_id: '4', program_name: 'Medicine & Surgery', degree_type: 'MBBS', duration: '5.5 Years' },
            { id: 'p8', college_id: '4', program_name: 'Nursing', degree_type: 'B.Sc.', duration: '4 Years' }
        ]
    },
    {
        id: '5',
        name: 'Singapore Management University',
        location: 'Singapore',
        description: 'Pioneer in business education in Southeast Asia.',
        contact_email: 'enquiry@smu.edu.sg',
        contact_phone: '+65 6828 0100',
        website: 'https://smu.edu.sg',
        address: '81 Victoria St, Singapore 188065',
        image_url: 'https://images.unsplash.com/photo-1525921429624-479b6a29d840?q=80&w=1000&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        programs: [
            { id: 'p9', college_id: '5', program_name: 'Accountancy', degree_type: 'B.Acc', duration: '4 Years' },
            { id: 'p10', college_id: '5', program_name: 'Data Science', degree_type: 'M.Sc.', duration: '1 Year' }
        ]
    },
    {
        id: '6',
        name: 'Berlin Arts University',
        location: 'Berlin, Germany',
        description: 'A vibrant community of artists and designers.',
        contact_email: 'hello@bau.de',
        contact_phone: '+49 30 1234 567',
        website: 'https://bau.de',
        address: 'Hardenbergstraße 33, 10623 Berlin',
        image_url: 'https://images.unsplash.com/photo-1492538368677-f6e0afe31dcc?q=80&w=1000&auto=format&fit=crop',
        created_at: new Date().toISOString(),
        programs: [
            { id: 'p11', college_id: '6', program_name: 'Fine Arts', degree_type: 'B.A.', duration: '4 Years' },
            { id: 'p12', college_id: '6', program_name: 'Visual Communication', degree_type: 'M.A.', duration: '2 Years' }
        ]
    }
];
