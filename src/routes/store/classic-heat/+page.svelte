<script>
	import { onMount } from "svelte";
	import { base } from "$app/paths";

	let mounted = false;

	onMount(() => {
		mounted = true;
	});
</script>

<svelte:head>
	<title>Classic Heat - Synergy DSP</title>
	<meta
		name="description"
		content="Classic Heat is a precision-engineered analog tape saturation and console preamp plugin designed for mixing, mastering, and sound design."
	/>
</svelte:head>

<main class="product-page" class:mounted>
	<!-- Breadcrumb Navigation -->
	<nav class="breadcrumb-nav">
		<div class="container">
			<div class="breadcrumb">
				<a href="{base}/">Home</a>
				<span>/</span>
				<a href="{base}/store">Store</a>
				<span>/</span>
				<span>Classic Heat</span>
			</div>
		</div>
	</nav>

	<!-- Product Hero -->
	<section class="product-hero">
		<div class="container">
			<div class="product-grid">
				<div class="product-image">
					<img
						src="{base}/classic-heat.png"
						alt="Classic Heat plugin interface with two VU meters, Drive, Output and Mix knobs, and 7.5, 15 and 30 IPS tape speed buttons on a yellow and black background"
					/>
				</div>
				<div class="product-info">
					<h1>Classic Heat</h1>
					<p class="product-tagline">
						Precision-engineered analog tape saturation and console
						preamp
					</p>
					<div class="product-actions">
						<a
							class="btn-musehub"
							href="https://www.musehub.com/en-gb/plugin/classic-heat"
							target="_blank"
							rel="noopener noreferrer"
						>
							<span>Buy on</span>
							<img src="{base}/musehub_wordmark_transparentbg.svg" alt="MuseHub" class="musehub-logo" />
						</a>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Product Description -->
	<section class="product-description">
		<div class="container">
			<div class="description-content">
				<h2>About Classic Heat</h2>
				<p>
					Classic Heat is a precision-engineered analog tape saturation and console preamp plugin designed for mixing, mastering, and sound design. Combining physics-based magnetic hysteresis modeling with sample-rate-invariant playback, it recreates the warmth, harmonic density, and natural transient compression of vintage reel-to-reel tape machines.
				</p>
				<p>
					Choose between three calibrated tape speeds: 7.5 IPS for thick, lo-fi warmth, 15 IPS for tight, punchy studio clarity, and 30 IPS for an open sound with extended headroom. Each speed adjusts magnetic saturation, high-frequency gap loss, and low-end head bump to deliver a distinct tonal character.
				</p>
				<p>
					A frequency-selective tape overload circuit helps tame harsh high-mid peaks under heavy drive while preserving sub-bass weight. Automatic unity gain calibration at 1 kHz compensates for small-signal gain differences across tape speeds and sample rates, making it easier to compare saturation characteristics.
				</p>
				<p>
					Shape your sound with dedicated Drive, Saturation, Tape Speed, Mix, and Output Gain controls, complemented by an analog-style soft-clipping output stage. Phase-coherent parallel processing helps prevent low-end cancellation when blending dry and processed signals.
				</p>
				<p>
					Classic Heat also features click-free oversampling up to 16x, constant DAW latency across all oversampling modes, and independent magnetic hysteresis processing for stereo channels.
				</p>
			</div>
		</div>
	</section>

	<!-- Key Features -->
	<section class="key-features">
		<div class="container">
			<h2>What Classic Heat offers</h2>
			<div class="features-grid">
				<div class="feature-card">
					<div class="feature-icon">📼</div>
					<h3>Physics-Based Tape Saturation</h3>
					<p>
						Jiles-Atherton magnetic hysteresis modeling recreates magnetic saturation, harmonic richness, and natural tape compression
					</p>
				</div>
				<div class="feature-card">
					<div class="feature-icon">🎛️</div>
					<h3>Three Calibrated Tape Speeds</h3>
					<p>
						Switch between 7.5, 15, and 30 IPS for distinct tonal characteristics, frequency responses, and low-end coloration
					</p>
				</div>
				<div class="feature-card">
					<div class="feature-icon">🎚️</div>
					<h3>Frequency-Selective Tape Squelch</h3>
					<p>
						Tame harsh high-mid peaks under heavy drive while preserving sub-bass weight
					</p>
				</div>
				<div class="feature-card">
					<div class="feature-icon">⚖️</div>
					<h3>Automatic Gain Calibration</h3>
					<p>
						Maintain small-signal unity gain at 1 kHz across tape speeds and sample rates
					</p>
				</div>
				<div class="feature-card">
					<div class="feature-icon">⚡</div>
					<h3>Click-Free Oversampling</h3>
					<p>
						Choose between Off, 2x, 4x, 8x, and 16x oversampling with seamless switching and constant DAW latency
					</p>
				</div>
				<div class="feature-card">
					<div class="feature-icon">🔀</div>
					<h3>Phase-Coherent Parallel Processing</h3>
					<p>
						Blend dry and saturated signals without low-end phase cancellation, with dedicated gain controls and analog-style output soft clipping
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Call to Action -->
	<section class="cta">
		<div class="container">
			<div class="cta-content">
				<h2>Get Classic Heat</h2>
				<p>
					Classic Heat is a precision-engineered analog tape saturation and console preamp plugin designed for mixing, mastering, and sound design.
				</p>
				<div class="cta-buttons">
					<a
						class="btn-musehub"
						href="https://www.musehub.com/en-gb/plugin/classic-heat"
						target="_blank"
						rel="noopener noreferrer"
					>
						<span>Buy on</span>
						<img src="{base}/musehub_wordmark_transparentbg.svg" alt="MuseHub" class="musehub-logo" />
					</a>
				</div>
			</div>
		</div>
	</section>

	<!-- Related Products -->
	<section class="related-products">
		<div class="container">
			<h2>You May Also Like</h2>
			<div class="related-grid">
				<div class="related-card">
					<div class="related-image">
						<img src="{base}/anaverb-v2.png" alt="ANAVERB V2" />
					</div>
					<div class="related-content">
						<h3>ANAVERB V2</h3>
						<p>
							Reverb with AI-driven, context-aware depth that locks
							sounds in place fast.
						</p>
						<a href="{base}/store/anaverb-v2" class="btn-view"
							>View Details</a
						>
					</div>
				</div>
				<div class="related-card">
					<div class="related-image">
						<img src="{base}/millenium v2.avif" alt="Millennium V2" />
					</div>
					<div class="related-content">
						<h3>Millennium V2</h3>
						<p>
							Vintage tube console VST delivering analog warmth,
							clarity, and control.
						</p>
						<a href="{base}/store/millennium" class="btn-view"
							>View Details</a
						>
					</div>
				</div>
			</div>
		</div>
	</section>
</main>

<style>
	.product-page {
		min-height: 100vh;
		background: linear-gradient(
			135deg,
			#0f0f23 0%,
			#1a1a2e 50%,
			#16213e 100%
		);
		color: white;
		opacity: 0;
		transform: translateY(20px);
		transition: all 0.8s ease;
	}

	.product-page.mounted {
		opacity: 1;
		transform: translateY(0);
	}

	.container {
		max-width: 1200px;
		margin: 0 auto;
		padding: 0 2rem;
	}

	/* Breadcrumb Navigation */
	.breadcrumb-nav {
		padding: 0.75rem 0;
	}

	.breadcrumb {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.9rem;
		color: rgba(255, 255, 255, 0.6);
	}

	.breadcrumb a {
		color: rgba(139, 92, 246, 0.8);
		text-decoration: none;
		transition: color 0.3s ease;
	}

	.breadcrumb a:hover {
		color: rgba(139, 92, 246, 1);
	}

	/* Product Hero */
	.product-hero {
		padding: 1rem 0 4rem;
	}

	.product-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		align-items: center;
	}

	.product-image {
		border-radius: 16px;
		overflow: hidden;
		box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
	}

	.product-image img {
		width: 100%;
		height: auto;
		display: block;
	}

	.product-info {
		padding: 2rem;
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 16px;
	}

	.product-info h1 {
		font-size: 3rem;
		font-weight: 700;
		margin-bottom: 1rem;
		background: linear-gradient(135deg, #ffffff 0%, #c4b5fd 100%);
		-webkit-background-clip: text;
		-webkit-text-fill-color: transparent;
		background-clip: text;
	}

	.product-tagline {
		font-size: 1.5rem;
		color: rgba(255, 255, 255, 0.8);
		margin-bottom: 2rem;
	}

	.product-actions {
		display: flex;
		gap: 1rem;
	}

	.btn-musehub {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.75rem;
		padding: 0.75rem 1.5rem;
		background: #000000;
		color: #ffffff;
		text-decoration: none;
		border-radius: 8px;
		font-weight: 600;
		transition: all 0.3s ease;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	.btn-musehub:hover {
		transform: translateY(-2px);
		box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
		background: #111111;
		border-color: rgba(255, 255, 255, 0.2);
	}

	.musehub-logo {
		height: 26px;
		width: auto;
	}

	/* Product Description */
	.product-description {
		padding: 4rem 0;
		background: rgba(255, 255, 255, 0.02);
	}

	.description-content {
		max-width: 800px;
		margin: 0 auto;
	}

	.description-content h2 {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 2rem;
		color: white;
	}

	.description-content p {
		font-size: 1.2rem;
		line-height: 1.8;
		color: rgba(255, 255, 255, 0.8);
		margin-bottom: 1.5rem;
	}

	/* Key Features */
	.key-features {
		padding: 4rem 0;
	}

	.key-features h2 {
		font-size: 2.5rem;
		font-weight: 700;
		text-align: center;
		margin-bottom: 3rem;
		color: white;
	}

	.features-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2rem;
	}

	.feature-card {
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 16px;
		padding: 2rem;
		transition: transform 0.3s ease;
	}

	.feature-card:hover {
		transform: translateY(-5px);
	}

	.feature-icon {
		font-size: 2.5rem;
		margin-bottom: 1rem;
	}

	.feature-card h3 {
		font-size: 1.5rem;
		font-weight: 600;
		margin-bottom: 1rem;
		color: rgba(139, 92, 246, 1);
	}

	.feature-card p {
		font-size: 1.1rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.8);
	}

	/* Call to Action */
	.cta {
		padding: 6rem 0;
		background: linear-gradient(
			135deg,
			rgba(99, 102, 241, 0.1) 0%,
			rgba(139, 92, 246, 0.1) 100%
		);
	}

	.cta-content {
		max-width: 800px;
		margin: 0 auto;
		text-align: center;
	}

	.cta-content h2 {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 1.5rem;
		color: white;
	}

	.cta-content p {
		font-size: 1.2rem;
		line-height: 1.8;
		color: rgba(255, 255, 255, 0.8);
		margin-bottom: 2rem;
	}

	.cta-buttons {
		display: flex;
		justify-content: center;
		gap: 1.5rem;
	}

	/* Related Products */
	.related-products {
		padding: 4rem 0;
	}

	.related-products h2 {
		font-size: 2.5rem;
		font-weight: 700;
		text-align: center;
		margin-bottom: 3rem;
		color: white;
	}

	.related-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
		gap: 2rem;
	}

	.related-card {
		background: rgba(255, 255, 255, 0.05);
		border: 1px solid rgba(255, 255, 255, 0.1);
		border-radius: 16px;
		overflow: hidden;
		transition: transform 0.3s ease;
	}

	.related-card:hover {
		transform: translateY(-5px);
	}

	.related-image {
		width: 100%;
		height: 200px;
		overflow: hidden;
	}

	.related-image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 0.3s ease;
	}

	.related-card:hover .related-image img {
		transform: scale(1.05);
	}

	.related-content {
		padding: 1.5rem;
	}

	.related-content h3 {
		font-size: 1.5rem;
		font-weight: 600;
		margin-bottom: 1rem;
		color: white;
	}

	.related-content p {
		font-size: 1rem;
		line-height: 1.6;
		color: rgba(255, 255, 255, 0.8);
		margin-bottom: 1.5rem;
	}

	.btn-view {
		display: inline-block;
		padding: 0.75rem 1.5rem;
		background: rgba(139, 92, 246, 0.1);
		border: 1px solid rgba(139, 92, 246, 0.3);
		color: white;
		text-decoration: none;
		border-radius: 8px;
		font-weight: 600;
		text-align: center;
		transition: all 0.3s ease;
	}

	.btn-view:hover {
		background: rgba(139, 92, 246, 0.2);
		border-color: rgba(139, 92, 246, 0.5);
	}

	/* Responsive Design */
	@media (max-width: 992px) {
		.features-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 768px) {
		.product-grid {
			grid-template-columns: 1fr;
		}

		.features-grid {
			grid-template-columns: 1fr;
		}

		.cta-buttons {
			flex-direction: column;
		}

		.product-actions {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 480px) {
		.container {
			padding: 0 1rem;
		}

		.product-info h1 {
			font-size: 2rem;
		}

		.product-tagline {
			font-size: 1.2rem;
		}

		.cta-content h2 {
			font-size: 2rem;
		}
	}
</style>
