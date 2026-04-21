<?php
/**
 * KONFIGURASI PORTOFOLIO
 * Edit data di sini untuk mengubah konten website
 */

return [
    'site' => [
        'title' => 'Portofolio - Ibnu Sabilul Rosad',
        'description' => 'Full Stack Developer Portfolio'
    ],
    
    'personal' => [
        'name' => 'Ibnu Sabilul Rosad',
        'title' => 'Full Stack Developer',
        'email' => 'ibnusabilulrosad240905@gmail.com',
        'phone' => '+62 812 3456 7890',
        'location' => 'Indonesia 🇮',
        'status' => 'Available for Projects',
        'bio' => 'Saya membangun website dan aplikasi yang cepat, aman, dan user-friendly. Fokus pada solusi digital yang memberikan nilai nyata bagi bisnis Anda.',
        'experience' => '5+',
        'projects' => '50+'
    ],
    
    'skills' => [
        [
            'name' => 'JavaScript', 
            'level' => 95, 
            // Contoh: file javascript.png di folder frontend/images/icons/
            'image' => 'javascript.png' 
        ],
        [
            'name' => 'Html', 
            'level' => 90, 
            'image' => 'html.png' 
        ],
        [
            'name' => 'C#', 
            'level' => 92, 
            'image' => 'javascript.png' 
        ],
        [
            'name' => 'Node.js', 
            'level' => 85, 
            'image' => 'javascript.png' 
        ],
        [
            'name' => 'Python', 
            'level' => 88, 
            'image' => 'javascript.png' 
        ],
        [
            'name' => 'CSS/Tailwind', 
            'level' => 93, 
            'image' => 'javascript.png' 
        ],
        [
            'name' => 'PHP', 
            'level' => 80, 
            'image' => 'php.png' 
        ],
        [
            'name' => 'MySQL', 
            'level' => 87, 
            'image' => 'mysql.png' 
        ],
        [
            'name' => 'React Native', 
            'level' => 82, 
            'image' => 'javascript.png' 
        ],
        [
            'name' => 'Laragon', 
            'level' => 78, 
            'image' => 'javascript.png' 
        ]
    ],
        
    
    'projects' => [
        [
            'title' => 'E-Commerce Platform',
            'desc' => 'Platform belanja online lengkap dengan sistem pembayaran, manajemen inventori, dan dashboard admin.',
            'image' => 'frontend/images/project1.jpg',
            'tags' => ['React', 'Node.js', 'MongoDB'],
            'link' => '#'
        ],
        [
            'title' => 'Analytics Dashboard',
            'desc' => 'Dashboard analitik real-time dengan visualisasi data interaktif dan laporan otomatis.',
            'image' => 'frontend/images/project2.jpg',
            'tags' => ['Vue.js', 'D3.js', 'Firebase'],
            'link' => '#'
        ],
        [
            'title' => 'Social Media App',
            'desc' => 'Aplikasi media sosial mobile dengan fitur chat real-time, stories, dan feed personalisasi.',
            'image' => 'frontend/images/project3.jpg',
            'tags' => ['React Native', 'GraphQL', 'AWS'],
            'link' => '#'
        ]
    ],
    
    'social' => [
        'github' => 'https://github.com/yourusername',
        'linkedin' => 'https://linkedin.com/in/yourusername',
        'instagram' => 'https://instagram.com/yourusername',
        'twitter' => 'https://twitter.com/yourusername'
    ]
];