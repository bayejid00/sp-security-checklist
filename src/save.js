/**
 * The save function for sp/security-checklist.
 *
 * All frontend rendering is handled by view.js (a standalone interactive script).
 * The block saves a placeholder div that view.js hydrates.
 */
export default function save( { attributes } ) {
	const {
		title,
		showPrecommit,
		showWporg,
		accentColor,
		showProgress,
		showFilters,
	} = attributes;

	return (
		<div
			className="sp-security-checklist-block"
			data-title={ title }
			data-show-precommit={ showPrecommit ? '1' : '0' }
			data-show-wporg={ showWporg ? '1' : '0' }
			data-accent-color={ accentColor }
			data-show-progress={ showProgress ? '1' : '0' }
			data-show-filters={ showFilters ? '1' : '0' }
		>
		</div>
	);
}
