/**
 * Security checklist data.
 * Tags: critical | woo | gut | wporg | free
 * Stage: commit | wporg
 */
const CHECKLIST_DATA = [
	// ── Pre-commit: Input sanitization & escaping ──────────────────────────
	{
		id: 'c-san-1', stage: 'commit', section: 'Input sanitization & escaping',
		text: 'Sanitize all $_POST, $_GET, $_REQUEST inputs using sanitize_text_field(), sanitize_email(), absint(), etc.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-san-2', stage: 'commit', section: 'Input sanitization & escaping',
		text: 'Escape all output with esc_html(), esc_attr(), esc_url(), esc_js() — never echo raw user data.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-san-3', stage: 'commit', section: 'Input sanitization & escaping',
		text: 'Use wp_kses() or wp_kses_post() when HTML output is intentionally allowed.',
		tags: [],
	},
	{
		id: 'c-san-4', stage: 'commit', section: 'Input sanitization & escaping',
		text: 'Validate data types before use — is_numeric(), is_email(), in_array() for allowlists.',
		tags: [],
	},

	// ── Pre-commit: Nonce verification ────────────────────────────────────
	{
		id: 'c-non-1', stage: 'commit', section: 'Nonce verification',
		text: 'Every form submission includes wp_nonce_field() and check_admin_referer() on the handler.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-non-2', stage: 'commit', section: 'Nonce verification',
		text: 'Every AJAX handler calls check_ajax_referer() before processing.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-non-3', stage: 'commit', section: 'Nonce verification',
		text: 'Every REST endpoint that mutates data uses a nonce or permission_callback — never __return_true.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-non-4', stage: 'commit', section: 'Nonce verification',
		text: 'Nonce actions use unique, descriptive strings — not a generic "nonce".',
		tags: [],
	},

	// ── Pre-commit: Capability checks ─────────────────────────────────────
	{
		id: 'c-cap-1', stage: 'commit', section: 'Capability checks',
		text: 'Every admin action verifies current_user_can() with the minimum required capability.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-cap-2', stage: 'commit', section: 'Capability checks',
		text: 'AJAX handlers check capabilities before and after nonce verification.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-cap-3', stage: 'commit', section: 'Capability checks',
		text: 'REST endpoints with permission_callback enforce capability checks — not just is_user_logged_in().',
		tags: [],
	},
	{
		id: 'c-cap-4', stage: 'commit', section: 'Capability checks',
		text: 'Frontend-only features are gated appropriately — not relying solely on UI hiding.',
		tags: [],
	},

	// ── Pre-commit: Database queries ──────────────────────────────────────
	{
		id: 'c-db-1', stage: 'commit', section: 'Database queries',
		text: 'All $wpdb queries use $wpdb->prepare() with placeholders — no string concatenation.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-db-2', stage: 'commit', section: 'Database queries',
		text: 'Custom DB table names always use $wpdb->prefix.',
		tags: [],
	},
	{
		id: 'c-db-3', stage: 'commit', section: 'Database queries',
		text: 'Use get_results() with ARRAY_A for structured data — not direct object access on untrusted schema.',
		tags: [],
	},

	// ── Pre-commit: File system & includes ───────────────────────────────
	{
		id: 'c-fs-1', stage: 'commit', section: 'File system & includes',
		text: 'No user-controlled values passed to include, require, file_get_contents, or file_put_contents.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-fs-2', stage: 'commit', section: 'File system & includes',
		text: 'No php:// or data:// stream wrappers accepted from user input.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-fs-3', stage: 'commit', section: 'File system & includes',
		text: 'File uploads validated by MIME type via wp_check_filetype() and extension allowlist.',
		tags: [],
	},
	{
		id: 'c-fs-4', stage: 'commit', section: 'File system & includes',
		text: 'No eval(), create_function(), or preg_replace() with the /e modifier.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-fs-5', stage: 'commit', section: 'File system & includes',
		text: 'No base64_decode() of user-supplied input executed as code.',
		tags: [ 'critical' ],
	},

	// ── Pre-commit: WooCommerce ───────────────────────────────────────────
	{
		id: 'c-woo-1', stage: 'commit', section: 'WooCommerce-specific',
		text: 'Product/order IDs retrieved via WC API — wc_get_order(), wc_get_product() — not raw $wpdb.',
		tags: [ 'woo' ],
	},
	{
		id: 'c-woo-2', stage: 'commit', section: 'WooCommerce-specific',
		text: 'Order ownership verified before displaying or modifying — get_user_id() checked against current user.',
		tags: [ 'woo', 'critical' ],
	},
	{
		id: 'c-woo-3', stage: 'commit', section: 'WooCommerce-specific',
		text: 'Payment hooks (woocommerce_payment_complete, etc.) verify order status before acting.',
		tags: [ 'woo' ],
	},
	{
		id: 'c-woo-4', stage: 'commit', section: 'WooCommerce-specific',
		text: 'No direct access to wp_posts for orders — use HPOS-compatible WC_Order_Query.',
		tags: [ 'woo' ],
	},
	{
		id: 'c-woo-5', stage: 'commit', section: 'WooCommerce-specific',
		text: 'Price/total output uses wc_price() — never a raw echo of floats.',
		tags: [ 'woo' ],
	},

	// ── Pre-commit: Gutenberg block security ─────────────────────────────
	{
		id: 'c-gut-1', stage: 'commit', section: 'Gutenberg block security',
		text: 'Block attributes registered with explicit type and sanitize_callback in register_block_type().',
		tags: [ 'gut' ],
	},
	{
		id: 'c-gut-2', stage: 'commit', section: 'Gutenberg block security',
		text: 'Dynamic block render_callback escapes all attribute output before rendering to HTML.',
		tags: [ 'gut', 'critical' ],
	},
	{
		id: 'c-gut-3', stage: 'commit', section: 'Gutenberg block security',
		text: 'REST API block endpoints have proper permission_callback — not __return_true.',
		tags: [ 'gut' ],
	},
	{
		id: 'c-gut-4', stage: 'commit', section: 'Gutenberg block security',
		text: 'No dangerouslySetInnerHTML in block editor JS with unescaped user-supplied content.',
		tags: [ 'gut' ],
	},
	{
		id: 'c-gut-5', stage: 'commit', section: 'Gutenberg block security',
		text: 'Data passed via wp_localize_script() or wp_add_inline_script() is sanitized first.',
		tags: [ 'gut' ],
	},

	// ── Pre-commit: PHPCS / WPCS gates ───────────────────────────────────
	{
		id: 'c-phpcs-1', stage: 'commit', section: 'PHPCS / WPCS gates',
		text: 'PHPCS with WordPress-Core + WordPress-Extra rulesets passes with zero errors.',
		tags: [],
	},
	{
		id: 'c-phpcs-2', stage: 'commit', section: 'PHPCS / WPCS gates',
		text: 'WordPress.Security.EscapeOutput.OutputNotEscaped — zero violations.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-phpcs-3', stage: 'commit', section: 'PHPCS / WPCS gates',
		text: 'WordPress.Security.NonceVerification — zero violations.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-phpcs-4', stage: 'commit', section: 'PHPCS / WPCS gates',
		text: 'WordPress.DB.PreparedSQL — zero violations.',
		tags: [ 'critical' ],
	},
	{
		id: 'c-phpcs-5', stage: 'commit', section: 'PHPCS / WPCS gates',
		text: 'Every phpcs:ignore suppression is documented inline with a reason comment.',
		tags: [],
	},

	// ── WP.org: Plugin guidelines ─────────────────────────────────────────
	{
		id: 'w-guide-1', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'No obfuscated code — all PHP/JS is human-readable source.',
		tags: [ 'wporg', 'critical' ],
	},
	{
		id: 'w-guide-2', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'No minified JS/CSS without the unminified source included or linked in the readme.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-guide-3', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'No external data calls on plugin activation without explicit user consent.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-guide-4', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'No tracking or telemetry without explicit opt-in — anonymous data collection clearly disclosed.',
		tags: [ 'wporg', 'free' ],
	},
	{
		id: 'w-guide-5', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'No admin notices that cannot be dismissed.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-guide-6', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'No calls to external URLs that are not documented in readme.txt.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-guide-7', stage: 'wporg', section: 'WordPress.org plugin guidelines',
		text: 'Plugin does not phone home or send data without opt-in.',
		tags: [ 'wporg', 'critical' ],
	},

	// ── WP.org: readme.txt compliance ─────────────────────────────────────
	{
		id: 'w-readme-1', stage: 'wporg', section: 'readme.txt compliance',
		text: 'Stable tag matches the actual plugin version in the main plugin file header.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-readme-2', stage: 'wporg', section: 'readme.txt compliance',
		text: 'Tested up to value is current WordPress major version.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-readme-3', stage: 'wporg', section: 'readme.txt compliance',
		text: 'All external service calls listed in readme.txt with a link to their privacy policy.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-readme-4', stage: 'wporg', section: 'readme.txt compliance',
		text: 'Changelog section is present and up to date.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-readme-5', stage: 'wporg', section: 'readme.txt compliance',
		text: 'Screenshots listed in readme.txt match actual plugin UI.',
		tags: [ 'wporg' ],
	},

	// ── WP.org: Freemium / pro-lite split ─────────────────────────────────
	{
		id: 'w-free-1', stage: 'wporg', section: 'Freemium / pro-lite split',
		text: 'Free version does not include dead or unreachable pro code paths that execute.',
		tags: [ 'free', 'wporg' ],
	},
	{
		id: 'w-free-2', stage: 'wporg', section: 'Freemium / pro-lite split',
		text: 'Pro feature upsells link to the plugin page — not a direct checkout bypassing WP.org guidelines.',
		tags: [ 'free', 'wporg' ],
	},
	{
		id: 'w-free-3', stage: 'wporg', section: 'Freemium / pro-lite split',
		text: 'License key validation is done server-side — no client-side bypass possible.',
		tags: [ 'free', 'critical' ],
	},
	{
		id: 'w-free-4', stage: 'wporg', section: 'Freemium / pro-lite split',
		text: 'Free and pro share the same slug prefix — no namespace collision between versions.',
		tags: [ 'free' ],
	},
	{
		id: 'w-free-5', stage: 'wporg', section: 'Freemium / pro-lite split',
		text: 'Deactivating the free plugin while pro is active does not break the site.',
		tags: [ 'free' ],
	},

	// ── WP.org: Asset & build hygiene ─────────────────────────────────────
	{
		id: 'w-asset-1', stage: 'wporg', section: 'Asset & build hygiene',
		text: '.distignore excludes node_modules, vendor (dev deps), .git, tests, and build scripts.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-asset-2', stage: 'wporg', section: 'Asset & build hygiene',
		text: 'No development credentials, API keys, or .env files in the SVN commit.',
		tags: [ 'wporg', 'critical' ],
	},
	{
		id: 'w-asset-3', stage: 'wporg', section: 'Asset & build hygiene',
		text: 'JS/CSS assets enqueued with wp_enqueue_script/style — not hardcoded script tags.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-asset-4', stage: 'wporg', section: 'Asset & build hygiene',
		text: 'Script/style versions match the plugin version for cache busting.',
		tags: [ 'wporg' ],
	},
	{
		id: 'w-asset-5', stage: 'wporg', section: 'Asset & build hygiene',
		text: 'All JS wrapped in (function($){...})(jQuery) to avoid jQuery.noConflict() conflicts.',
		tags: [ 'wporg' ],
	},
];

export default CHECKLIST_DATA;
