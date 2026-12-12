export const categories = [
	{ id: 'all', name: 'Semua Menu', icon: 'tools-kitchen-2' },
	{ id: 'mie', name: 'Aneka Mie', icon: 'bowl-chopsticks', title: 'Zona Resmi Pencinta Mie MAMAW!' },
	{ id: 'pangsit', name: 'Pangsit & Wonton', icon: 'dumpling', title: 'Bukan Pangsit Biasa, Ini Pangsit Legenda!' },
	{ id: 'dimsum', name: 'Dimsum', icon: 'dumpling', title: 'Dimsum Keju Lumer, Renyah di Luar!' },
	{ id: 'udang', name: 'Olahan Udang', icon: 'fish', title: 'Rasa Udang MAMAW? Auto Candu!' },
	{ id: 'camilan', name: 'Aneka Camilan', icon: 'basket', title: 'Camilan Gurih untuk Teman Santai!' }
];

export const menuItems = [
	{
		id: 'mie-jeubew',
		name: 'Mie Jeubew',
		price: 12000,
		image: '/img/miejbw.png',
		category: 'mie',
		badge: 'Best Seller',
		badgeType: 'warning',
		spicyLevel: 'Level 1-10',
		isFavorite: true,
		desc: 'Mie gurih khas Mamaw dengan sentuhan rempah pilihan. Rasanya nendang, pedasnya ngangenin, cocok buat pencinta mie sejati!'
	},
	{
		id: 'mie-rakyat-pedas-asin',
		name: 'Mie Rakyat Pedas Asin',
		price: 12000,
		image: '/img/mie pedas asin.png',
		category: 'mie',
		badge: 'Hot Item',
		badgeType: 'danger',
		spicyLevel: 'Level 1-10',
		isFavorite: false,
		desc: 'Mie pedas gurih dengan bumbu asin khas rumahan yang bikin nagih. Memiliki Level Kepedasan 1-10.'
	},
	{
		id: 'mie-rakyat-pedas-manis',
		name: 'Mie Rakyat Pedas Manis',
		price: 12000,
		image: '/img/mie jbw2.png',
		category: 'mie',
		badge: 'Favorit',
		badgeType: 'primary',
		spicyLevel: 'Level 1-10',
		isFavorite: false,
		desc: 'Perpaduan pedas dan manis dalam satu mangkuk! Mie ini disajikan dengan saus spesial Mamaw, Memiliki Level Kepedasan 1-10.'
	},
	{
		id: 'mie-ramen',
		name: 'Mie Ramen',
		price: 15000,
		image: '/img/mie ramen.png',
		category: 'mie',
		badge: 'Special',
		badgeType: 'info',
		spicyLevel: 'Gurih Kaldu Mantap',
		isFavorite: false,
		desc: 'Ramen khas Jepang dengan sentuhan lokal. Kuah gurih, mie kenyal, lengkap dengan full topping, telur dan chicken katsu!'
	},
	{
		id: 'wonton-chilli-oil',
		name: 'Wonton Chilli Oil',
		price: 12000,
		image: '/img/pangsit2.png',
		category: 'pangsit',
		badge: 'Favorit',
		badgeType: 'danger',
		spicyLevel: 'Level 1-5',
		isFavorite: true,
		desc: 'Pangsit rebus isi daging ayam pilihan, disiram minyak cabai khas Mamaw yang wangi dan pedasnya nampol! Gurih, pedas, dan nagih dalam satu suapan! Memiliki Level Kepedasan 1-5.'
	},
	{
		id: 'udang-rambutan',
		name: 'Udang Rambutan',
		price: 12000,
		image: '/img/udang rambutan.png',
		category: 'udang',
		badge: 'Super Crispy',
		badgeType: 'warning',
		spicyLevel: 'Isi 3 Pcs',
		isFavorite: true,
		desc: 'Udang pilihan dibalut mie renyah menyerupai rambut rambutan, digoreng hingga keemasan. Renyah di luar, juicy di dalam - camilan premium yang bikin nagih! Berisi 3 pcs.'
	},
	{
		id: 'udang-keju',
		name: 'Udang Keju',
		price: 12000,
		image: '/img/udang.png',
		category: 'udang',
		badge: 'New',
		badgeType: 'success',
		spicyLevel: 'Isi 3 Pcs',
		isFavorite: false,
		desc: 'Perpaduan udang segar dan keju meleleh dalam balutan renyah yang gurih. Sekali gigit, lumer di mulut - rasa mewah yang bikin jatuh cinta! Berisi 3 pcs.'
	},
	{
		id: 'dimsum-goreng-keju-lumer',
		name: 'Dimsum Goreng Keju Lumer',
		price: 15000,
		image: '/img/dimsum-goreng-keju-lumer.png',
		category: 'dimsum',
		badge: 'Keju Lumer',
		badgeType: 'warning',
		spicyLevel: 'Gurih & Keju',
		isFavorite: true,
		desc: 'Dimsum goreng renyah dengan isian keju yang lumer dan gurih.'
	},
	{
		id: 'dimsum-goreng-keju-lumer-chilli-oil',
		name: 'Dimsum Goreng Keju Lumer Mix Chilli Oil',
		price: 16000,
		image: '/img/dimsum-goreng-keju-lumer-chilli-oil.png',
		category: 'dimsum',
		badge: 'Pedas Gurih',
		badgeType: 'danger',
		spicyLevel: 'Level 1-5',
		isFavorite: false,
		desc: 'Dimsum goreng keju lumer dengan chilli oil. Pilih level pedas 1-5 saat memesan.'
	},
	{
		id: 'mix-platter',
		name: 'Mix Platter',
		price: 23500,
		image: '/img/mix-platter.png',
		category: 'camilan',
		badge: 'Menu Baru',
		badgeType: 'primary',
		spicyLevel: 'Camilan Komplet',
		isFavorite: true,
		desc: 'Aneka camilan gurih dalam satu platter untuk dinikmati bersama.'
	},
	{
		id: 'wonton-goreng-chilli-oil',
		name: 'Wonton Goreng Chilli Oil',
		price: 12000,
		image: '/img/wonton-goreng-chilli-oil.png',
		category: 'pangsit',
		badge: 'Menu Baru',
		badgeType: 'danger',
		spicyLevel: 'Level 1-5',
		isFavorite: false,
		desc: 'Wonton goreng renyah dengan chilli oil. Pilih level pedas 1-5 saat memesan.'
	},
	{
		id: 'lumpia-udang',
		name: 'Lumpia Udang',
		price: 12000,
		image: '/img/lumpia-udang.png',
		category: 'udang',
		badge: 'Menu Baru',
		badgeType: 'warning',
		spicyLevel: 'Gurih & Renyah',
		isFavorite: false,
		desc: 'Lumpia udang goreng dengan kulit renyah dan isian gurih.'
	}
];

