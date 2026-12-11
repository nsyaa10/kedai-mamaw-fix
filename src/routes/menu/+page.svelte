<script>
	import { categories, menuItems } from "#lib/data/menu.js";
	import { storeInfo } from "#lib/data/store-info.js";
	import { cartCount, cartTotal, formatRupiah } from "#lib/stores/cart.js";
	import { isCartOpen, isMobileMenuOpen } from "#lib/stores/ui.js";
	import MenuItemCard from "#lib/components/MenuItemCard.svelte";
	import AppIcon from "#lib/components/AppIcon.svelte";
	import { heroEntrance, scrollReveal, pressSpring } from "#lib/utils/motion.js";

	let activeCategory = $state("all");
	let searchQuery = $state("");

	let filteredItems = $derived(
		menuItems.filter((item) => {
			const matchesCategory =
				activeCategory === "all" || item.category === activeCategory;
			const q = searchQuery.toLowerCase().trim();
			const matchesSearch =
				q === "" ||
				item.name.toLowerCase().includes(q) ||
				item.desc.toLowerCase().includes(q) ||
				(item.badge && item.badge.toLowerCase().includes(q));
			return matchesCategory && matchesSearch;
		}),
	);

	function selectCategory(id) {
		activeCategory = id;
	}

	function clearSearch() {
		searchQuery = "";
	}

	function resetFilters() {
		searchQuery = "";
		activeCategory = "all";
	}

	function openCart() {
		isCartOpen.set(true);
	}
</script>

<svelte:head>
	<title>Menu Lengkap - {storeInfo.name}</title>
	<meta
		name="description"
		content="Jelajahi 10 menu spesial Kedai Mie Mamaw: Mie Jeubew, Mie Ramen, Wonton Chilli Oil, Bakso Urat Keju Mercon, dan Udang Rambutan. Pesan cepat via WhatsApp!"
	/>
	<meta property="og:title" content="Menu Lengkap - {storeInfo.name}" />
	<meta
		property="og:description"
		content="10 pilihan mie pedas gurih level 1-10, wonton chili oil, udang rambutan, dan bakso keju mercon. {storeInfo.tagline}"
	/>
	<meta name="twitter:title" content="Menu Lengkap - {storeInfo.name}" />
	<meta
		name="twitter:description"
		content="10 pilihan mie pedas gurih level 1-10, wonton chili oil, udang rambutan, dan bakso keju mercon."
	/>
</svelte:head>

<div class="menu-page" class:has-cart-bar={$cartCount > 0 && !$isMobileMenuOpen && !$isCartOpen}>
	<!-- Page Header Banner -->
	<header class="menu-hero-banner">
		<div class="hero-dish-art" aria-hidden="true">
			<img src="/img/miejbw.png" alt="" />
		</div>
		<div class="banner-container" use:heroEntrance={{ delay: 0.05 }}>
			<span class="banner-eyebrow">Menu Pilihan Mamaw</span>
			<h1 class="banner-title">Daftar Menu Kedai Mie Mamaw</h1>
			<p class="banner-subtitle">
				Semua hidangan dimasak fresh saat pesanan masuk. Pilih menu ke keranjang atau pesan langsung via WhatsApp.
			</p>

		</div>
	</header>

	<!-- Main Content Area -->
	<main class="menu-content-container">
		<!-- Search Bar -->
		<div class="search-wrapper">
			<div class="search-input-box">
				<AppIcon name="search" class="search-icon" />
				<input
					type="text"
					bind:value={searchQuery}
					placeholder="Cari mie jeubew, wonton, bakso, udang..."
					class="search-input"
					aria-label="Cari menu makanan"
				/>
				{#if searchQuery}
					<button
						type="button"
						class="clear-search-btn"
						onclick={clearSearch}
						aria-label="Hapus kata kunci pencarian"
					>
						<AppIcon name="x" />
					</button>
				{/if}
			</div>
		</div>

		<!-- Category Filter Card -->
		<div class="category-filter-card" use:heroEntrance={{ delay: 0.15 }}>
			<div class="category-tabs-scroll">
				<div
					class="category-tabs"
					role="tablist"
					aria-label="Kategori Menu"
				>
					{#each categories as cat}
						{@const count =
							cat.id === "all"
								? menuItems.length
								: menuItems.filter((m) => m.category === cat.id)
										.length}
						<button
							type="button"
							role="tab"
							aria-selected={activeCategory === cat.id}
							class="tab-btn"
							class:active={activeCategory === cat.id}
							onclick={() => selectCategory(cat.id)}
							use:pressSpring
						>
							<AppIcon name={cat.icon} />
							<span class="tab-name">{cat.name}</span>
							<span class="count-pill">{count}</span>
						</button>
					{/each}
				</div>
			</div>
		</div>

		<!-- Menu Display Section -->
		{#if filteredItems.length === 0}
			<!-- Not Found Empty State -->
			<div class="not-found-card">
				<div class="not-found-icon">
					<AppIcon name="search" />
				</div>
				<h3>Menu Tidak Ditemukan</h3>
				<p>
					Tidak ada menu yang sesuai dengan pencarian "<strong
						>{searchQuery}</strong
					>".
				</p>
				<button type="button" class="btn-reset" onclick={resetFilters}>
					<AppIcon name="rotate-clockwise" />
					<span>Tampilkan Semua Menu</span>
				</button>
			</div>
		{:else if activeCategory === "all" && searchQuery.trim() === ""}
			<!-- Grouped Category View when browsing all without active search -->
			{#each categories.filter((c) => c.id !== "all") as cat}
				{@const itemsInCategory = menuItems.filter(
					(i) => i.category === cat.id,
				)}
				{#if itemsInCategory.length > 0}
					<section class="category-group-section">
						<div class="category-group-header" use:scrollReveal>
							<div class="cat-header-left">
								<span class="cat-pill-tag">
									<AppIcon name={cat.icon} />
									{cat.name}
								</span>
								<h2 class="cat-group-title">
									{cat.title || cat.name}
								</h2>
							</div>
							<span class="group-count-badge"
								>{itemsInCategory.length} Menu</span
							>
						</div>

						<div class="menu-items-grid">
							{#each itemsInCategory as item (item.id)}
								<MenuItemCard {item} />
							{/each}
						</div>
					</section>
				{/if}
			{/each}
		{:else}
			<!-- Filtered / Search Results View -->
			<div class="filtered-header" use:scrollReveal>
				<p class="search-result-label">
					Menampilkan <strong>{filteredItems.length}</strong> menu
					{#if searchQuery}
						untuk "<em>{searchQuery}</em>"
					{/if}
					{#if activeCategory !== "all"}
						kategori <strong
							>{categories.find((c) => c.id === activeCategory)
								?.name}</strong
						>
					{/if}
				</p>
				{#if searchQuery || activeCategory !== "all"}
					<button
						type="button"
						class="btn-clear-filter"
						onclick={resetFilters}
					>
						Reset Filter
					</button>
				{/if}
			</div>

			{#key activeCategory}
				<div class="menu-items-grid">
					{#each filteredItems as item (item.id)}
						<MenuItemCard {item} />
					{/each}
				</div>
			{/key}
		{/if}
	</main>

	<!-- Floating Mobile/Tablet Cart Bar (hidden while drawers are open) -->
	{#if $cartCount > 0 && !$isMobileMenuOpen && !$isCartOpen}
		<div class="floating-cart-bar">
			<div class="cart-bar-container">
				<div class="cart-bar-info">
					<div class="cart-bar-badge">
						<AppIcon name="shopping-bag" />
						<span>{$cartCount} Item</span>
					</div>
					<div class="cart-bar-total">
						<span class="cart-bar-label">Total Sementara:</span>
						<strong class="cart-bar-price"
							>{formatRupiah($cartTotal)}</strong
						>
					</div>
				</div>

				<button type="button" class="cart-bar-btn" onclick={openCart}>
					<span>Lihat Keranjang</span>
					<AppIcon name="arrow-right" />
				</button>
			</div>
		</div>
	{/if}
</div>

<style>
	.menu-page {
		min-height: 85vh;
		background: var(--color-brand-cream-light);
		padding-bottom: 1rem;
		overflow-x: hidden;
		width: 100%;
		max-width: 100vw;
	}

	.menu-page.has-cart-bar {
		padding-bottom: 4.5rem;
	}

	/* Hero Banner */
	.menu-hero-banner {
		background:
			linear-gradient(90deg, rgba(20, 12, 11, 0.88) 0%, rgba(20, 12, 11, 0.58) 52%, rgba(20, 12, 11, 0.18) 100%),
			radial-gradient(circle at 82% 48%, rgba(217, 35, 46, 0.16), transparent 24rem),
			linear-gradient(115deg, #1a1110 0%, #24100f 58%, #130d0c 100%);
		color: white;
		padding: 3.75rem clamp(1.5rem, 4vw, 3.5rem) 3.25rem;
		text-align: center;
		position: relative;
		border-bottom: 1px solid rgba(245, 158, 11, 0.22);
		overflow: hidden;
		width: 100%;
	}

	.menu-hero-banner::before {
		content: "";
		position: absolute;
		inset: 0;
		background:
			repeating-linear-gradient(90deg, transparent 0, transparent 79px, rgba(255, 255, 255, 0.018) 80px),
			linear-gradient(90deg, rgba(0, 0, 0, 0.2), transparent 38%, transparent 72%, rgba(0, 0, 0, 0.28));
		pointer-events: none;
	}

	.menu-hero-banner::after {
		content: "";
		position: absolute;
		left: 50%;
		bottom: 0;
		width: min(520px, 70%);
		height: 3px;
		transform: translateX(-50%);
		background: #d9232e;
		box-shadow: 0 -4px 18px rgba(217, 35, 46, 0.55);
		pointer-events: none;
	}

	.hero-dish-art {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: hidden;
		opacity: 1;
		pointer-events: none;
	}

	.hero-dish-art::after {
		content: "";
		position: absolute;
		inset: 0;
		background:
			linear-gradient(90deg, rgba(20, 12, 11, 0.82) 0%, rgba(20, 12, 11, 0.42) 48%, rgba(20, 12, 11, 0.12) 100%),
			linear-gradient(0deg, rgba(20, 12, 11, 0.62) 0%, transparent 38%, rgba(20, 12, 11, 0.16) 100%);
	}

	.hero-dish-art img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 62% 52%;
		transform: scale(1.03);
		filter: saturate(0.82) contrast(1.08) brightness(0.72);
	}

	.banner-container {
		max-width: 820px;
		margin: 0 auto;
		position: relative;
		z-index: 2;
		padding: 0 0.5rem;
		text-align: center;
	}

	.banner-eyebrow {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		margin-bottom: 0.75rem;
		font-size: 0.72rem;
		font-weight: 850;
		text-transform: uppercase;
		color: #f6c35b;
		letter-spacing: 1.8px;
	}

	.banner-eyebrow::before,
	.banner-eyebrow::after {
		content: "";
		width: 28px;
		height: 1px;
		background: rgba(246, 195, 91, 0.65);
	}

	.banner-title {
		font-family: var(--font-display);
		font-size: clamp(1.85rem, 4.5vw, 2.75rem);
		font-weight: 850;
		margin-bottom: 0.85rem;
		color: #fffdf9;
		letter-spacing: 0;
		line-height: 1.12;
		word-break: break-word;
		text-shadow: 0 3px 18px rgba(0, 0, 0, 0.35);
	}

	.banner-subtitle {
		font-size: 1.02rem;
		color: #d6d3d1;
		line-height: 1.65;
		margin-bottom: 2rem;
	}

	/* Search Bar */
	.search-wrapper {
		max-width: 1200px;
		margin: 0 auto 1rem;
		width: 100%;
	}

	.search-input-box {
		position: relative;
		background: #fffdf9;
		border-radius: 14px;
		padding: 0.45rem 0.75rem 0.45rem 1.25rem;
		display: flex;
		align-items: center;
		box-shadow:
			0 8px 22px rgba(48, 35, 31, 0.08),
			0 0 0 1px rgba(245, 158, 11, 0.1);
		border: 1px solid #e7dfd4;
		transition:
			border-color var(--transition-fast),
			box-shadow var(--transition-fast);
		width: 100%;
		box-sizing: border-box;
	}

	.search-input-box:focus-within {
		border-color: #d9232e;
		box-shadow:
			0 12px 34px rgba(0, 0, 0, 0.38),
			0 0 0 3px rgba(217, 35, 46, 0.16);
	}

	:global(.search-icon) {
		color: var(--color-brand-muted);
		font-size: 1.05rem;
		margin-right: 0.75rem;
		flex-shrink: 0;
	}

	.search-input {
		flex: 1;
		border: none;
		outline: none;
		font-size: 0.95rem;
		color: var(--color-brand-dark);
		padding: 0.65rem 0;
		font-family: inherit;
		background: transparent;
		min-width: 0;
	}

	.clear-search-btn {
		background: var(--color-brand-cream);
		border: none;
		color: var(--color-brand-muted);
		cursor: pointer;
		width: 32px;
		height: 32px;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 0.85rem;
		transition: all var(--transition-fast);
		flex-shrink: 0;
	}

	.clear-search-btn:hover {
		background: var(--color-brand-red);
		color: #ffffff;
	}

	/* Main Content Container */
	.menu-content-container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 2.5rem clamp(1.5rem, 4vw, 3.5rem) 2rem;
		box-sizing: border-box;
	}

	/* Category Filter Tabs with hidden scrollbar */
	.category-filter-card {
		background: #ffffff;
		border: 1px solid var(--color-brand-border-subtle);
		border-radius: var(--radius-md);
		padding: 0.75rem;
		margin: 0 0 1.75rem;
		box-shadow: 0 6px 18px rgba(48, 35, 31, 0.06);
		box-sizing: border-box;
	}

	.category-tabs-scroll {
		overflow-x: auto;
		padding: 0;
		margin: 0;
		-webkit-overflow-scrolling: touch;
		scrollbar-width: none;
		-ms-overflow-style: none;
	}

	.category-tabs-scroll::-webkit-scrollbar {
		display: none;
	}

	.category-tabs {
		display: grid;
		grid-template-columns:
			minmax(190px, 1.15fr)
			repeat(4, minmax(150px, 1fr));
		align-items: center;
		gap: 0.65rem;
		width: 100%;
		padding: 0;
	}

	.tab-btn {
		min-height: 52px;
		justify-content: center;
		background: #ffffff;
		border: 1px solid var(--color-brand-border);
		color: var(--color-brand-charcoal);
		padding: 0.65rem 1.25rem;
		border-radius: var(--radius-full);
		font-size: 0.88rem;
		font-weight: 750;
		font-family: inherit;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		transition: all var(--transition-fast);
		box-shadow: var(--shadow-xs);
		white-space: nowrap;
	}

	.tab-btn:hover {
		border-color: var(--color-brand-gold);
		color: var(--color-brand-red);
		background: var(--color-brand-gold-subtle);
		transform: translateY(-2px);
	}

	.tab-btn.active {
		background: var(--color-brand-red);
		color: #ffffff;
		border-color: var(--color-brand-red);
		box-shadow: var(--shadow-glow-red);
	}

	.count-pill {
		background: rgba(0, 0, 0, 0.07);
		padding: 0.15rem 0.55rem;
		border-radius: var(--radius-full);
		font-size: 0.75rem;
		font-weight: 800;
	}

	.tab-btn.active .count-pill {
		background: rgba(255, 255, 255, 0.25);
		color: #ffffff;
	}

	/* Grouped Category Sections */
	.category-group-section {
		margin-bottom: 3rem;
	}

	.category-group-section:last-of-type {
		margin-bottom: 0.75rem;
	}

	.category-group-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		margin-bottom: 1.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 2px solid var(--color-brand-border);
		gap: 1rem;
	}

	.cat-header-left {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.cat-pill-tag {
		font-size: 0.75rem;
		font-weight: 800;
		color: var(--color-brand-red);
		background: var(--color-brand-red-subtle);
		padding: 0.25rem 0.75rem;
		border-radius: var(--radius-full);
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		width: fit-content;
		letter-spacing: 0.3px;
	}

	.cat-group-title {
		font-family: var(--font-display);
		font-size: clamp(1.35rem, 3.5vw, 1.65rem);
		font-weight: 850;
		color: var(--color-brand-dark);
		margin: 0;
		letter-spacing: -0.3px;
		word-break: break-word;
	}

	.group-count-badge {
		font-size: 0.85rem;
		color: var(--color-brand-muted);
		font-weight: 700;
		background: #ffffff;
		padding: 0.3rem 0.8rem;
		border-radius: var(--radius-full);
		border: 1px solid var(--color-brand-border);
		white-space: nowrap;
		flex-shrink: 0;
	}

	/* Menu Grid */
	.menu-items-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1.75rem;
	}

	/* Filtered search header */
	.filtered-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1.75rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--color-brand-border);
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.search-result-label {
		color: var(--color-brand-charcoal);
		font-size: 0.98rem;
	}

	.btn-clear-filter {
		background: none;
		border: 1px solid var(--color-brand-red);
		color: var(--color-brand-red);
		padding: 0.35rem 0.85rem;
		border-radius: var(--radius-full);
		font-size: 0.82rem;
		font-weight: 700;
		cursor: pointer;
		transition: all var(--transition-fast);
	}

	.btn-clear-filter:hover {
		background: var(--color-brand-red);
		color: white;
	}

	/* Not Found Card */
	.not-found-card {
		text-align: center;
		padding: 4.5rem 1.5rem;
		background: #ffffff;
		border-radius: var(--radius-xl);
		border: 1px solid var(--color-brand-border);
		box-shadow: var(--shadow-sm);
		max-width: 540px;
		margin: 2rem auto;
	}

	.not-found-icon {
		width: 76px;
		height: 76px;
		border-radius: 50%;
		background: var(--color-brand-gold-subtle);
		color: var(--color-brand-red);
		font-size: 2rem;
		display: flex;
		align-items: center;
		justify-content: center;
		margin: 0 auto 1.5rem;
		border: 1px solid rgba(245, 158, 11, 0.3);
	}

	.not-found-card h3 {
		font-family: var(--font-display);
		font-size: 1.4rem;
		font-weight: 850;
		color: var(--color-brand-dark);
		margin-bottom: 0.6rem;
	}

	.not-found-card p {
		color: var(--color-brand-muted);
		margin-bottom: 1.75rem;
		font-size: 0.95rem;
	}

	.btn-reset {
		background: var(--color-brand-red);
		color: white;
		border: none;
		padding: 0.85rem 1.85rem;
		border-radius: var(--radius-full);
		font-weight: 750;
		font-size: 0.95rem;
		font-family: inherit;
		cursor: pointer;
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		box-shadow: var(--shadow-glow-red);
		transition: all var(--transition-fast);
	}

	.btn-reset:hover {
		background: var(--color-brand-red-hover);
		transform: translateY(-2px);
	}

	/* FLOATING CART BAR */
	.floating-cart-bar {
		position: fixed;
		bottom: calc(16px + env(safe-area-inset-bottom, 0px));
		left: 0;
		right: 0;
		z-index: 1600;
		padding: 0 1.25rem;
		animation: floatUp 0.35s cubic-bezier(0.165, 0.84, 0.44, 1);
		pointer-events: none;
	}

	.cart-bar-container {
		max-width: 620px;
		margin: 0 auto;
		background: #241915;
		color: white;
		border-radius: var(--radius-md);
		padding: 0.8rem 1.15rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.85rem;
		box-shadow: 0 10px 28px rgba(48, 35, 31, 0.28);
		border: 1px solid #3D2D27;
		pointer-events: auto;
	}

	.cart-bar-info {
		display: flex;
		align-items: center;
		gap: 0.9rem;
		min-width: 0;
		flex: 1;
	}

	.cart-bar-badge {
		background: var(--color-brand-red);
		color: white;
		font-size: 0.78rem;
		font-weight: 800;
		padding: 0.4rem 0.78rem;
		border-radius: var(--radius-full);
		display: inline-flex;
		align-items: center;
		gap: 0.38rem;
		white-space: nowrap;
		flex-shrink: 0;
		box-shadow: 0 2px 8px rgba(217, 35, 46, 0.4);
	}

	.cart-bar-total {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.cart-bar-label {
		font-size: 0.72rem;
		color: #a8a29e;
		font-weight: 600;
		white-space: nowrap;
	}

	.cart-bar-price {
		font-family: var(--font-display);
		font-size: 1.15rem;
		color: var(--color-brand-gold);
		font-weight: 850;
		line-height: 1.2;
		white-space: nowrap;
	}

	.cart-bar-btn {
		background: #15803D;
		color: white;
		border: none;
		padding: 0.7rem 1.15rem;
		border-radius: var(--radius-sm);
		font-weight: 750;
		font-size: 0.88rem;
		font-family: inherit;
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		white-space: nowrap;
		flex-shrink: 0;
		cursor: pointer;
		transition: background-color var(--transition-fast);
	}

	.cart-bar-btn:hover {
		background: #166534;
	}

	/* RESPONSIVE */
	@media (max-width: 1100px) {
		.menu-items-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 768px) {
		.category-filter-card {
			margin: 0 0 1.25rem;
			padding: 0.45rem;
		}
		.category-tabs {
			display: flex;
			width: max-content;
			min-width: 100%;
			gap: 0.5rem;
		}
		.tab-btn {
			min-height: 48px;
			padding: 0.58rem 1rem;
		}
		.hero-dish-art {
			right: 0;
			width: 100%;
			height: 100%;
			opacity: 1;
		}
		.hero-dish-art img {
			object-position: 58% 52%;
		}
		.banner-container {
			max-width: 620px;
		}
		.menu-content-container {
			padding: 2rem 1rem 1.75rem;
		}
		.category-group-header {
			align-items: flex-end;
			gap: 0.75rem;
		}
		.group-count-badge {
			font-size: 0.78rem;
			padding: 0.25rem 0.65rem;
		}
	}

	@media (max-width: 600px) {
		.search-wrapper {
			margin-bottom: 0.75rem;
		}
		.search-input-box {
			min-height: 54px;
			padding: 0.35rem 0.55rem 0.35rem 0.9rem;
		}
		.category-filter-card {
			padding: 0.35rem;
		}
		.tab-btn {
			min-height: 44px;
			padding: 0.5rem 0.85rem;
			font-size: 0.82rem;
		}
		.menu-hero-banner {
			padding: 2.25rem 1rem 2rem;
		}
		.hero-dish-art {
			top: 0;
			right: 0;
			bottom: 0;
			width: 100%;
			height: 100%;
			opacity: 1;
		}
		.hero-dish-art img {
			object-position: 54% 50%;
			transform: scale(1.08);
		}
		.banner-eyebrow {
			font-size: 0.66rem;
			letter-spacing: 1.25px;
		}
		.banner-subtitle {
			font-size: 0.9rem;
			margin-bottom: 1.4rem;
			max-width: 520px;
			margin-inline: auto;
		}
		.search-input-box {
			padding: 0.25rem 0.5rem 0.25rem 1rem;
		}
		.menu-content-container {
			padding: 1.5rem 1rem 1.25rem;
			width: 100%;
			box-sizing: border-box;
		}
		.category-group-section {
			margin-bottom: 2.25rem;
		}
		.menu-items-grid {
			grid-template-columns: 1fr;
			gap: 1.25rem;
			width: 100%;
			box-sizing: border-box;
		}
		.floating-cart-bar {
			padding: 0 0.75rem;
			bottom: calc(12px + env(safe-area-inset-bottom, 0px));
		}
		.cart-bar-container {
			padding: 0.65rem 0.75rem;
			gap: 0.55rem;
		}
		.cart-bar-info {
			gap: 0.6rem;
		}
		.cart-bar-badge {
			padding: 0.34rem 0.6rem;
			font-size: 0.72rem;
		}
		.cart-bar-label {
			font-size: 0.66rem;
		}
		.cart-bar-price {
			font-size: 0.98rem;
		}
		.cart-bar-btn {
			padding: 0.58rem 0.8rem;
			font-size: 0.8rem;
			gap: 0.35rem;
		}
	}

	@media (max-width: 380px) {
		.floating-cart-bar {
			padding: 0 0.55rem;
		}
		.cart-bar-container {
			padding: 0.6rem 0.65rem;
			gap: 0.45rem;
		}
		.cart-bar-info {
			gap: 0.45rem;
		}
		.cart-bar-badge {
			padding: 0.3rem 0.52rem;
			font-size: 0.68rem;
		}
		.cart-bar-label {
			font-size: 0.62rem;
		}
		.cart-bar-price {
			font-size: 0.9rem;
		}
		.cart-bar-btn {
			padding: 0.52rem 0.68rem;
			font-size: 0.76rem;
			gap: 0.3rem;
		}
	}

	@keyframes floatUp {
		from {
			opacity: 0;
			transform: translateY(25px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
</style>
