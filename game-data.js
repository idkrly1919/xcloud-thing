// Game Library Data for Xbox Cloud Gaming

const gameLibrary = {
    quickAccess: [
        {
            id: 'halo-infinite',
            title: 'Halo Infinite',
            image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=600&fit=crop',
            genre: 'Shooter',
            xcloudId: 'HALO_INFINITE'
        },
        {
            id: 'forza-horizon-5',
            title: 'Forza Horizon 5',
            image: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=400&h=600&fit=crop',
            genre: 'Racing',
            xcloudId: 'FORZA_HORIZON_5'
        },
        {
            id: 'minecraft',
            title: 'Minecraft',
            image: 'https://images.unsplash.com/photo-1625805866449-3589fe3f71a3?w=400&h=600&fit=crop',
            genre: 'Sandbox',
            xcloudId: 'MINECRAFT'
        },
        {
            id: 'starfield',
            title: 'Starfield',
            image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=600&fit=crop',
            genre: 'RPG',
            xcloudId: 'STARFIELD'
        },
        {
            id: 'gears-5',
            title: 'Gears 5',
            image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=600&fit=crop',
            genre: 'Action',
            xcloudId: 'GEARS_5'
        },
        {
            id: 'sea-of-thieves',
            title: 'Sea of Thieves',
            image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=600&fit=crop',
            genre: 'Adventure',
            xcloudId: 'SEA_OF_THIEVES'
        }
    ],
    
    gamePass: [
        {
            id: 'fallout-76',
            title: 'Fallout 76',
            image: 'https://images.unsplash.com/photo-1509792308279-0fbf68fe3db7?w=400&h=600&fit=crop',
            genre: 'RPG',
            xcloudId: 'FALLOUT_76'
        },
        {
            id: 'cyberpunk',
            title: 'Cyberpunk 2077',
            image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=600&fit=crop',
            genre: 'RPG',
            xcloudId: 'CYBERPUNK_2077'
        },
        {
            id: 'flight-sim',
            title: 'Flight Simulator',
            image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&h=600&fit=crop',
            genre: 'Simulation',
            xcloudId: 'FLIGHT_SIMULATOR'
        },
        {
            id: 'doom-eternal',
            title: 'DOOM Eternal',
            image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=400&h=600&fit=crop',
            genre: 'Shooter',
            xcloudId: 'DOOM_ETERNAL'
        },
        {
            id: 'grounded',
            title: 'Grounded',
            image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=600&fit=crop',
            genre: 'Survival',
            xcloudId: 'GROUNDED'
        },
        {
            id: 'pentiment',
            title: 'Pentiment',
            image: 'https://images.unsplash.com/photo-1481487196290-c152efe083f5?w=400&h=600&fit=crop',
            genre: 'Adventure',
            xcloudId: 'PENTIMENT'
        },
        {
            id: 'hitman',
            title: 'Hitman Trilogy',
            image: 'https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=400&h=600&fit=crop',
            genre: 'Action',
            xcloudId: 'HITMAN_TRILOGY'
        },
        {
            id: 'deathloop',
            title: 'Deathloop',
            image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=600&fit=crop',
            genre: 'Action',
            xcloudId: 'DEATHLOOP'
        }
    ],
    
    browse: [
        {
            id: 'browse-games',
            title: 'Browse your games',
            icon: '🎮',
            type: 'category'
        },
        {
            id: 'dead-island-2',
            title: 'Dead Island 2',
            subtitle: 'Now available',
            image: 'https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?w=800&h=450&fit=crop',
            type: 'featured'
        },
        {
            id: 'game-pass-promo',
            title: 'Games under 1GB',
            subtitle: 'Play now',
            image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800&h=450&fit=crop',
            type: 'promotion'
        },
        {
            id: 'homestead-arcana',
            title: 'Homestead Arcana',
            subtitle: "Wield nature's magic",
            image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=800&h=450&fit=crop',
            type: 'featured'
        }
    ],
    
    featured: [
        {
            id: 'game-pass-ultimate',
            title: 'Xbox Game Pass Ultimate',
            subtitle: 'Play hundreds of games',
            image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=1200&h=400&fit=crop',
            type: 'promotion'
        },
        {
            id: 'new-releases',
            title: 'New This Month',
            subtitle: 'Fresh games to explore',
            image: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?w=1200&h=400&fit=crop',
            type: 'collection'
        }
    ]
};

// Hero background images rotation
const heroBackgrounds = [
    'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=1920&h=800&fit=crop',
    'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=800&fit=crop',
    'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=1920&h=800&fit=crop',
    'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=1920&h=800&fit=crop'
];

// Recently played games (stored in localStorage)
function getRecentlyPlayed() {
    const recent = localStorage.getItem('recentlyPlayed');
    return recent ? JSON.parse(recent) : [];
}

function addToRecentlyPlayed(gameId) {
    let recent = getRecentlyPlayed();
    // Remove if already exists
    recent = recent.filter(id => id !== gameId);
    // Add to front
    recent.unshift(gameId);
    // Keep only last 10
    recent = recent.slice(0, 10);
    localStorage.setItem('recentlyPlayed', JSON.stringify(recent));
}

// Get game by ID
function getGameById(gameId) {
    const allGames = [...gameLibrary.quickAccess, ...gameLibrary.gamePass];
    return allGames.find(game => game.id === gameId);
}
