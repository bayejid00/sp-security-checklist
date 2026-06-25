=== SP Security Checklist ===
Contributors: shapedplugin
Tags: security, checklist, qa, gutenberg, woocommerce, block
Requires at least: 6.3
Tested up to: 6.7
Requires PHP: 7.4
Stable tag: 1.0.0
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

An interactive Gutenberg block for WordPress plugin security QA checklists covering Pre-commit review and WordPress.org submission stages.

== Description ==

**SP Security Checklist** adds a fully interactive security QA checklist block to the WordPress editor. Built for WordPress plugin development teams, it covers two critical stages:

* **Pre-commit / Code Review** — Input sanitization, nonce verification, capability checks, database queries, file system security, WooCommerce-specific checks, Gutenberg block security, and PHPCS/WPCS gates.
* **WordPress.org Submission** — Plugin guidelines compliance, readme.txt requirements, freemium/pro-lite split rules, and asset/build hygiene.

**Features:**

* 52 security checks across 13 sections
* Filter by tag: Critical, WooCommerce, Gutenberg, WP.org, Freemium
* Progress bars per stage
* Persistent checked state via localStorage
* Fully accessible (keyboard-navigable checkboxes)
* Accent color customizable from the block sidebar
* Stages individually toggleable
* Responsive — works on mobile

**Block Attributes:**

* Title
* Show/hide Pre-commit stage
* Show/hide WP.org Submission stage
* Accent color (color picker)
* Show/hide progress bars
* Show/hide tag filters

== Installation ==

1. Upload the `sp-security-checklist` folder to `/wp-content/plugins/`.
2. Activate the plugin in **Plugins → Installed Plugins**.
3. Edit any page or post and search for **SP Security Checklist** in the block inserter.
4. Configure the block via the sidebar controls.

== Frequently Asked Questions ==

= Does the checked state persist between sessions? =

Yes. Checked items are saved in the browser's localStorage, keyed by the block title. Each block instance with a different title maintains its own state.

= Can I have multiple instances on the same page? =

Yes, as long as each block has a unique title, their states will be stored and restored independently.

= Does this require WooCommerce? =

No. WooCommerce-specific checks are included in the checklist content but the block itself has no WooCommerce dependency. You can filter them out using the tag filter.

== Screenshots ==

1. Block in the frontend — showing progress bars, tag filters, and interactive checkboxes.
2. Block editor sidebar — stage toggles, display options, and accent color picker.
3. Tag filter in action — showing only Critical checks.

== Changelog ==

= 1.0.0 =
* Initial release.
* 52 checks across Pre-commit and WP.org Submission stages.
* Tag filters: Critical, WooCommerce, Gutenberg, WP.org, Freemium.
* Persistent localStorage state.
* Accessible keyboard navigation.
* Accent color customization.

== Upgrade Notice ==

= 1.0.0 =
Initial release.
