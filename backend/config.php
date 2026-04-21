<?php
// backend/config.php - Pusat Data Portofolio (Edit di sini!)

return [
    'site' => [
        'title' => 'Portofolio - Ibnu Sabilul Rosad',
        'description' => 'Full Stack Developer Portfolio'
    ],
    
    'personal' => [
        'name' => 'Ibnu Sabilul Rosad',
        'title' => 'Full Stack Developer',
        'email' => 'ibnusabilulrosad240905@gmail.com',
        'phone' => '+62 819 1480 7943',
        'location' => 'Nganjuk, Indonesia',
        'status' => 'Available for Projects',
        'bio' => 'Saya membangun website dan aplikasi yang cepat, aman, dan user-friendly. Fokus pada solusi digital yang memberikan nilai nyata bagi bisnis Anda.',
        'experience' => '5+',
        'projects' => '50+'
    ],
    
    'skills' => [
        ['name' => 'JavaScript', 'level' => 95, 'icon' => '🟩'],
        ['name' => 'PHP', 'level' => 85, 'icon' => '🐘'],
        ['name' => 'Laravel', 'level' => 88, 'icon' => '🔷'],
        ['name' => 'MySQL', 'level' => 87, 'icon' => '🗄️'],
        ['name' => 'Tailwind CSS', 'level' => 90, 'icon' => '🎨'],
        ['name' => 'React', 'level' => 82, 'icon' => '⚛️'],
        ['name' => 'Node.js', 'level' => 80, 'icon' => '🟢'],
        ['name' => 'Python', 'level' => 78, 'icon' => '🐍']
    ],
    
    'projects' => [
        [
            'title' => 'E-Commerce Platform',
            'desc' => 'Platform belanja online lengkap dengan payment gateway, manajemen inventori, dan dashboard admin.',
            'image' => 'frontend/images/project1.jpg',
            'tags' => ['Laravel', 'MySQL', 'Tailwind'],
            'link' => '#'
        ],
        [
            'title' => 'Analytics Dashboard',
            'desc' => 'Dashboard analitik real-time dengan visualisasi data interaktif dan laporan otomatis.',
            'image' => 'frontend/images/project2.jpg',
            'tags' => ['PHP', 'Chart.js', 'Bootstrap'],
            'link' => '#'
        ],
        [
            'title' => 'Smart Compost IoT',
            'desc' => 'Sistem IoT untuk mengubah sampah organik menjadi pupuk cair otomatis dengan monitoring mobile.',
            'image' => 'frontend/images/project3.jpg',
            'tags' => ['IoT', 'Python', 'MQTT'],
            'link' => '#'
        ]
    ],
    
    'social' => [
        'github' => 'https://github.com/yourusername',
        'linkedin' => 'www.linkedin.com/in/ibnu-sabilul-rosad',
        'instagram' => 'https://instagram.com/yourusername'
    ]
];