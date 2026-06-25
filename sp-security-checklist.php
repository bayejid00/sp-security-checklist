<?php
/**
 * Plugin Name:       SP Security Checklist
 * Plugin URI:        https://shapedplugin.com
 * Description:       A Gutenberg block for WordPress plugin security QA checklists — Pre-commit and WordPress.org submission stages.
 * Version:           1.0.0
 * Requires at least: 6.3
 * Requires PHP:      7.4
 * Author:            ShapedPlugin LLC
 * Author URI:        https://shapedplugin.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       sp-security-checklist
 * Domain Path:       /languages
 *
 * @package SpSecurityChecklist
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'SP_SECURITY_CHECKLIST_VERSION', '1.0.0' );
define( 'SP_SECURITY_CHECKLIST_PATH', plugin_dir_path( __FILE__ ) );
define( 'SP_SECURITY_CHECKLIST_URL', plugin_dir_url( __FILE__ ) );

/**
 * Registers the block using block.json metadata.
 */
function sp_security_checklist_register_block() {
	register_block_type( SP_SECURITY_CHECKLIST_PATH . 'build' );
}
add_action( 'init', 'sp_security_checklist_register_block' );
