/**
 * Frontend view script for sp/security-checklist block.
 * Hydrates the placeholder div saved by save.js into a fully interactive checklist.
 * Uses localStorage to persist checked state per-block (keyed by block title).
 */

const CHECKLIST_DATA = [
	{ id: 'c-san-1', stage: 'commit', section: 'Input sanitization & escaping', text: 'Sanitize all $_POST, $_GET, $_REQUEST inputs using sanitize_text_field(), sanitize_email(), absint(), etc.', tags: [ 'critical' ] },
	{ id: 'c-san-2', stage: 'commit', section: 'Input sanitization & escaping', text: 'Escape all output with esc_html(), esc_attr(), esc_url(), esc_js() — never echo raw user data.', tags: [ 'critical' ] },
	{ id: 'c-san-3', stage: 'commit', section: 'Input sanitization & escaping', text: 'Use wp_kses() or wp_kses_post() when HTML output is intentionally allowed.', tags: [] },
	{ id: 'c-san-4', stage: 'commit', section: 'Input sanitization & escaping', text: 'Validate data types before use — is_numeric(), is_email(), in_array() for allowlists.', tags: [] },
	{ id: 'c-non-1', stage: 'commit', section: 'Nonce verification', text: 'Every form submission includes wp_nonce_field() and check_admin_referer() on the handler.', tags: [ 'critical' ] },
	{ id: 'c-non-2', stage: 'commit', section: 'Nonce verification', text: 'Every AJAX handler calls check_ajax_referer() before processing.', tags: [ 'critical' ] },
	{ id: 'c-non-3', stage: 'commit', section: 'Nonce verification', text: 'Every REST endpoint that mutates data uses a nonce or permission_callback — never __return_true.', tags: [ 'critical' ] },
	{ id: 'c-non-4', stage: 'commit', section: 'Nonce verification', text: 'Nonce actions use unique, descriptive strings — not a generic "nonce".', tags: [] },
	{ id: 'c-cap-1', stage: 'commit', section: 'Capability checks', text: 'Every admin action verifies current_user_can() with the minimum required capability.', tags: [ 'critical' ] },
	{ id: 'c-cap-2', stage: 'commit', section: 'Capability checks', text: 'AJAX handlers check capabilities before and after nonce verification.', tags: [ 'critical' ] },
	{ id: 'c-cap-3', stage: 'commit', section: 'Capability checks', text: 'REST endpoints with permission_callback enforce capability checks — not just is_user_logged_in().', tags: [] },
	{ id: 'c-cap-4', stage: 'commit', section: 'Capability checks', text: 'Frontend-only features are gated appropriately — not relying solely on UI hiding.', tags: [] },
	{ id: 'c-db-1', stage: 'commit', section: 'Database queries', text: 'All $wpdb queries use $wpdb->prepare() with placeholders — no string concatenation.', tags: [ 'critical' ] },
	{ id: 'c-db-2', stage: 'commit', section: 'Database queries', text: 'Custom DB table names always use $wpdb->prefix.', tags: [] },
	{ id: 'c-db-3', stage: 'commit', section: 'Database queries', text: 'Use get_results() with ARRAY_A for structured data — not direct object access on untrusted schema.', tags: [] },
	{ id: 'c-fs-1', stage: 'commit', section: 'File system & includes', text: 'No user-controlled values passed to include, require, file_get_contents, or file_put_contents.', tags: [ 'critical' ] },
	{ id: 'c-fs-2', stage: 'commit', section: 'File system & includes', text: 'No php:// or data:// stream wrappers accepted from user input.', tags: [ 'critical' ] },
	{ id: 'c-fs-3', stage: 'commit', section: 'File system & includes', text: 'File uploads validated by MIME type via wp_check_filetype() and extension allowlist.', tags: [] },
	{ id: 'c-fs-4', stage: 'commit', section: 'File system & includes', text: 'No eval(), create_function(), or preg_replace() with the /e modifier.', tags: [ 'critical' ] },
	{ id: 'c-fs-5', stage: 'commit', section: 'File system & includes', text: 'No base64_decode() of user-supplied input executed as code.', tags: [ 'critical' ] },
	{ id: 'c-woo-1', stage: 'commit', section: 'WooCommerce-specific', text: 'Product/order IDs retrieved via WC API — wc_get_order(), wc_get_product() — not raw $wpdb.', tags: [ 'woo' ] },
	{ id: 'c-woo-2', stage: 'commit', section: 'WooCommerce-specific', text: 'Order ownership verified before displaying or modifying — get_user_id() checked against current user.', tags: [ 'woo', 'critical' ] },
	{ id: 'c-woo-3', stage: 'commit', section: 'WooCommerce-specific', text: 'Payment hooks (woocommerce_payment_complete, etc.) verify order status before acting.', tags: [ 'woo' ] },
	{ id: 'c-woo-4', stage: 'commit', section: 'WooCommerce-specific', text: 'No direct access to wp_posts for orders — use HPOS-compatible WC_Order_Query.', tags: [ 'woo' ] },
	{ id: 'c-woo-5', stage: 'commit', section: 'WooCommerce-specific', text: 'Price/total output uses wc_price() — never a raw echo of floats.', tags: [ 'woo' ] },
	{ id: 'c-gut-1', stage: 'commit', section: 'Gutenberg block security', text: 'Block attributes registered with explicit type and sanitize_callback in register_block_type().', tags: [ 'gut' ] },
	{ id: 'c-gut-2', stage: 'commit', section: 'Gutenberg block security', text: 'Dynamic block render_callback escapes all attribute output before rendering to HTML.', tags: [ 'gut', 'critical' ] },
	{ id: 'c-gut-3', stage: 'commit', section: 'Gutenberg block security', text: 'REST API block endpoints have proper permission_callback — not __return_true.', tags: [ 'gut' ] },
	{ id: 'c-gut-4', stage: 'commit', section: 'Gutenberg block security', text: 'No dangerouslySetInnerHTML in block editor JS with unescaped user-supplied content.', tags: [ 'gut' ] },
	{ id: 'c-gut-5', stage: 'commit', section: 'Gutenberg block security', text: 'Data passed via wp_localize_script() or wp_add_inline_script() is sanitized first.', tags: [ 'gut' ] },
	{ id: 'c-phpcs-1', stage: 'commit', section: 'PHPCS / WPCS gates', text: 'PHPCS with WordPress-Core + WordPress-Extra rulesets passes with zero errors.', tags: [] },
	{ id: 'c-phpcs-2', stage: 'commit', section: 'PHPCS / WPCS gates', text: 'WordPress.Security.EscapeOutput.OutputNotEscaped — zero violations.', tags: [ 'critical' ] },
	{ id: 'c-phpcs-3', stage: 'commit', section: 'PHPCS / WPCS gates', text: 'WordPress.Security.NonceVerification — zero violations.', tags: [ 'critical' ] },
	{ id: 'c-phpcs-4', stage: 'commit', section: 'PHPCS / WPCS gates', text: 'WordPress.DB.PreparedSQL — zero violations.', tags: [ 'critical' ] },
	{ id: 'c-phpcs-5', stage: 'commit', section: 'PHPCS / WPCS gates', text: 'Every phpcs:ignore suppression is documented inline with a reason comment.', tags: [] },
	{ id: 'w-guide-1', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'No obfuscated code — all PHP/JS is human-readable source.', tags: [ 'wporg', 'critical' ] },
	{ id: 'w-guide-2', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'No minified JS/CSS without the unminified source included or linked in the readme.', tags: [ 'wporg' ] },
	{ id: 'w-guide-3', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'No external data calls on plugin activation without explicit user consent.', tags: [ 'wporg' ] },
	{ id: 'w-guide-4', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'No tracking or telemetry without explicit opt-in — anonymous data collection clearly disclosed.', tags: [ 'wporg', 'free' ] },
	{ id: 'w-guide-5', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'No admin notices that cannot be dismissed.', tags: [ 'wporg' ] },
	{ id: 'w-guide-6', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'No calls to external URLs that are not documented in readme.txt.', tags: [ 'wporg' ] },
	{ id: 'w-guide-7', stage: 'wporg', section: 'WordPress.org plugin guidelines', text: 'Plugin does not phone home or send data without opt-in.', tags: [ 'wporg', 'critical' ] },
	{ id: 'w-readme-1', stage: 'wporg', section: 'readme.txt compliance', text: 'Stable tag matches the actual plugin version in the main plugin file header.', tags: [ 'wporg' ] },
	{ id: 'w-readme-2', stage: 'wporg', section: 'readme.txt compliance', text: 'Tested up to value is current WordPress major version.', tags: [ 'wporg' ] },
	{ id: 'w-readme-3', stage: 'wporg', section: 'readme.txt compliance', text: 'All external service calls listed in readme.txt with a link to their privacy policy.', tags: [ 'wporg' ] },
	{ id: 'w-readme-4', stage: 'wporg', section: 'readme.txt compliance', text: 'Changelog section is present and up to date.', tags: [ 'wporg' ] },
	{ id: 'w-readme-5', stage: 'wporg', section: 'readme.txt compliance', text: 'Screenshots listed in readme.txt match actual plugin UI.', tags: [ 'wporg' ] },
	{ id: 'w-free-1', stage: 'wporg', section: 'Freemium / pro-lite split', text: 'Free version does not include dead or unreachable pro code paths that execute.', tags: [ 'free', 'wporg' ] },
	{ id: 'w-free-2', stage: 'wporg', section: 'Freemium / pro-lite split', text: 'Pro feature upsells link to the plugin page — not a direct checkout bypassing WP.org guidelines.', tags: [ 'free', 'wporg' ] },
	{ id: 'w-free-3', stage: 'wporg', section: 'Freemium / pro-lite split', text: 'License key validation is done server-side — no client-side bypass possible.', tags: [ 'free', 'critical' ] },
	{ id: 'w-free-4', stage: 'wporg', section: 'Freemium / pro-lite split', text: 'Free and pro share the same slug prefix — no namespace collision between versions.', tags: [ 'free' ] },
	{ id: 'w-free-5', stage: 'wporg', section: 'Freemium / pro-lite split', text: 'Deactivating the free plugin while pro is active does not break the site.', tags: [ 'free' ] },
	{ id: 'w-asset-1', stage: 'wporg', section: 'Asset & build hygiene', text: '.distignore excludes node_modules, vendor (dev deps), .git, tests, and build scripts.', tags: [ 'wporg' ] },
	{ id: 'w-asset-2', stage: 'wporg', section: 'Asset & build hygiene', text: 'No development credentials, API keys, or .env files in the SVN commit.', tags: [ 'wporg', 'critical' ] },
	{ id: 'w-asset-3', stage: 'wporg', section: 'Asset & build hygiene', text: 'JS/CSS assets enqueued with wp_enqueue_script/style — not hardcoded script tags.', tags: [ 'wporg' ] },
	{ id: 'w-asset-4', stage: 'wporg', section: 'Asset & build hygiene', text: 'Script/style versions match the plugin version for cache busting.', tags: [ 'wporg' ] },
	{ id: 'w-asset-5', stage: 'wporg', section: 'Asset & build hygiene', text: 'All JS wrapped in (function($){...})(jQuery) to avoid jQuery.noConflict() conflicts.', tags: [ 'wporg' ] },
];

const TAG_META = {
	critical: { label: 'Critical', cls: 'sp-scl-tag--critical' },
	woo:      { label: 'WooCommerce', cls: 'sp-scl-tag--woo' },
	gut:      { label: 'Gutenberg', cls: 'sp-scl-tag--gut' },
	wporg:    { label: 'WP.org', cls: 'sp-scl-tag--wporg' },
	free:     { label: 'Freemium', cls: 'sp-scl-tag--free' },
};

const STAGE_META = {
	commit: { label: 'Pre-commit / Code Review', badgeCls: 'sp-scl-stage-badge--commit' },
	wporg:  { label: 'WordPress.org Submission', badgeCls: 'sp-scl-stage-badge--wporg' },
};

const FILTERS = [
	{ key: 'all',      label: 'All' },
	{ key: 'critical', label: 'Critical only' },
	{ key: 'woo',      label: 'WooCommerce' },
	{ key: 'gut',      label: 'Gutenberg' },
	{ key: 'wporg',    label: 'WP.org rules' },
	{ key: 'free',     label: 'Freemium' },
];

function initChecklist( el ) {
	const cfg = {
		title:          el.dataset.title          || 'Plugin Security Checklist',
		showPrecommit:  el.dataset.showPrecommit  !== '0',
		showWporg:      el.dataset.showWporg      !== '0',
		accentColor:    el.dataset.accentColor    || '#1D9E75',
		showProgress:   el.dataset.showProgress   !== '0',
		showFilters:    el.dataset.showFilters    !== '0',
	};

	const storageKey = 'sp_scl_' + encodeURIComponent( cfg.title );
	let checked   = {};
	let activeFilter = 'all';

	// Load persisted state
	try {
		const saved = localStorage.getItem( storageKey );
		if ( saved ) { checked = JSON.parse( saved ); }
	} catch ( e ) {}

	function persist() {
		try { localStorage.setItem( storageKey, JSON.stringify( checked ) ); } catch ( e ) {}
	}

	function visibleStages() {
		return [
			cfg.showPrecommit && 'commit',
			cfg.showWporg && 'wporg',
		].filter( Boolean );
	}

	function filteredItems( stage ) {
		return CHECKLIST_DATA.filter( ( item ) => {
			if ( item.stage !== stage ) { return false; }
			if ( activeFilter === 'all' ) { return true; }
			return item.tags.includes( activeFilter );
		} );
	}

	function progressFor( stage ) {
		const all   = CHECKLIST_DATA.filter( ( i ) => i.stage === stage );
		const done  = all.filter( ( i ) => checked[ i.id ] ).length;
		return { done, total: all.length };
	}

	function render() {
		const accent = cfg.accentColor;
		const stages = visibleStages();

		let html = `<div class="sp-scl-wrap">`;
		html += `<div class="sp-scl-header">
			<div class="sp-scl-header-inner">
				<span class="sp-scl-icon" aria-hidden="true">🛡</span>
				<div>
					<h2 class="sp-scl-title">${ escHtml( cfg.title ) }</h2>
					<p class="sp-scl-subtitle">${ CHECKLIST_DATA.length } checks &nbsp;·&nbsp; <span class="sp-scl-crit-count">${ CHECKLIST_DATA.filter( i => i.tags.includes('critical') ).length } critical</span></p>
				</div>
			</div>
			<button class="sp-scl-reset-btn" data-action="reset" title="Reset all checks">Reset</button>
		</div>`;

		// Progress bars
		if ( cfg.showProgress && stages.length ) {
			html += `<div class="sp-scl-progress-section">`;
			stages.forEach( ( stage ) => {
				const { done, total } = progressFor( stage );
				const pct = total ? Math.round( done / total * 100 ) : 0;
				html += `<div class="sp-scl-progress-row">
					<span class="sp-scl-progress-label">${ STAGE_META[ stage ].label }</span>
					<div class="sp-scl-progress-track">
						<div class="sp-scl-progress-fill" style="width:${ pct }%;background:${ accent }"></div>
					</div>
					<span class="sp-scl-progress-count">${ done }/${ total }</span>
				</div>`;
			} );
			html += `</div>`;
		}

		// Filters
		if ( cfg.showFilters ) {
			html += `<div class="sp-scl-filters" role="group" aria-label="Filter by tag">`;
			FILTERS.forEach( ( f ) => {
				const active = f.key === activeFilter ? ' sp-scl-filter--active' : '';
				html += `<button class="sp-scl-filter-btn${ active }" data-filter="${ f.key }" style="${ f.key === activeFilter ? `background:${ accent };border-color:${ accent };color:#fff` : '' }">${ f.label }</button>`;
			} );
			html += `</div>`;
		}

		// Stages + sections + items
		stages.forEach( ( stage ) => {
			const items = filteredItems( stage );
			if ( ! items.length ) { return; }
			const sections = [ ...new Set( items.map( i => i.section ) ) ];

			html += `<div class="sp-scl-stage">
				<div class="sp-scl-stage-header">
					<h3 class="sp-scl-stage-title">${ STAGE_META[ stage ].label }</h3>
					<span class="sp-scl-stage-badge ${ STAGE_META[ stage ].badgeCls }">${ stage === 'commit' ? 'Pre-commit' : 'WP.org' }</span>
				</div>`;

			sections.forEach( ( sec ) => {
				const secItems = items.filter( i => i.section === sec );
				html += `<div class="sp-scl-section">
					<p class="sp-scl-section-label">${ escHtml( sec ) }</p>`;

				secItems.forEach( ( item ) => {
					const isDone = !! checked[ item.id ];
					const tags = item.tags.map( t => `<span class="sp-scl-tag ${ TAG_META[t].cls }">${ TAG_META[t].label }</span>` ).join( '' );
					html += `<label class="sp-scl-item${ isDone ? ' sp-scl-item--done' : '' }" data-item-id="${ item.id }">
						<span class="sp-scl-checkbox${ isDone ? ' sp-scl-checkbox--checked' : '' }" style="${ isDone ? `background:${ accent };border-color:${ accent }` : '' }" role="checkbox" aria-checked="${ isDone }" tabindex="0" data-id="${ item.id }">
							${ isDone ? '<svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1 4L3.5 6.5L9 1" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>' : '' }
						</span>
						<span class="sp-scl-item-body">
							<span class="sp-scl-item-text">${ escHtml( item.text ) }</span>
							<span class="sp-scl-item-tags">${ tags }</span>
						</span>
					</label>`;
				} );

				html += `</div>`;
			} );

			html += `</div>`;
		} );

		html += `</div>`;
		el.innerHTML = html;
		bindEvents();
	}

	function bindEvents() {
		// Checkbox toggle
		el.querySelectorAll( '.sp-scl-checkbox' ).forEach( ( cb ) => {
			cb.addEventListener( 'click', () => toggle( cb.dataset.id ) );
			cb.addEventListener( 'keydown', ( e ) => {
				if ( e.key === ' ' || e.key === 'Enter' ) {
					e.preventDefault();
					toggle( cb.dataset.id );
				}
			} );
		} );

		// Filters
		el.querySelectorAll( '.sp-scl-filter-btn' ).forEach( ( btn ) => {
			btn.addEventListener( 'click', () => {
				activeFilter = btn.dataset.filter;
				render();
			} );
		} );

		// Reset
		const resetBtn = el.querySelector( '[data-action="reset"]' );
		if ( resetBtn ) {
			resetBtn.addEventListener( 'click', () => {
				if ( window.confirm( 'Reset all checks?' ) ) {
					checked = {};
					persist();
					render();
				}
			} );
		}
	}

	function toggle( id ) {
		checked[ id ] = ! checked[ id ];
		persist();
		render();
	}

	function escHtml( str ) {
		return String( str )
			.replace( /&/g, '&amp;' )
			.replace( /</g, '&lt;' )
			.replace( />/g, '&gt;' )
			.replace( /"/g, '&quot;' );
	}

	render();
}

// Boot all blocks on the page
document.querySelectorAll( '.sp-security-checklist-block' ).forEach( initChecklist );
