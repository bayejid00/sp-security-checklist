import { __ } from '@wordpress/i18n';
import {
	useBlockProps,
	InspectorControls,
	BlockControls,
} from '@wordpress/block-editor';
import {
	PanelBody,
	PanelRow,
	ToggleControl,
	TextControl,
	ColorPicker,
	CardBody,
	Card,
} from '@wordpress/components';
import { useState } from '@wordpress/element';
import CHECKLIST_DATA from './data';
import './editor.scss';

const TAG_LABELS = {
	critical: 'Critical',
	woo: 'WooCommerce',
	gut: 'Gutenberg',
	wporg: 'WP.org',
	free: 'Freemium',
};

const STAGE_LABELS = {
	commit: 'Pre-commit / Code Review',
	wporg: 'WordPress.org Submission',
};

export default function Edit( { attributes, setAttributes } ) {
	const { title, showPrecommit, showWporg, accentColor, showProgress, showFilters } = attributes;
	const blockProps = useBlockProps( { className: 'sp-security-checklist-block' } );

	const visibleStages = [
		showPrecommit && 'commit',
		showWporg && 'wporg',
	].filter( Boolean );

	const visibleItems = CHECKLIST_DATA.filter( ( item ) =>
		visibleStages.includes( item.stage )
	);

	const totalCount = visibleItems.length;
	const criticalCount = visibleItems.filter( ( i ) => i.tags.includes( 'critical' ) ).length;

	return (
		<>
			<InspectorControls>
				<PanelBody title={ __( 'Checklist Stages', 'sp-security-checklist' ) } initialOpen={ true }>
					<PanelRow>
						<ToggleControl
							label={ __( 'Pre-commit / Code Review', 'sp-security-checklist' ) }
							checked={ showPrecommit }
							onChange={ ( val ) => setAttributes( { showPrecommit: val } ) }
						/>
					</PanelRow>
					<PanelRow>
						<ToggleControl
							label={ __( 'WordPress.org Submission', 'sp-security-checklist' ) }
							checked={ showWporg }
							onChange={ ( val ) => setAttributes( { showWporg: val } ) }
						/>
					</PanelRow>
				</PanelBody>

				<PanelBody title={ __( 'Display Options', 'sp-security-checklist' ) } initialOpen={ true }>
					<PanelRow>
						<ToggleControl
							label={ __( 'Show progress bars', 'sp-security-checklist' ) }
							checked={ showProgress }
							onChange={ ( val ) => setAttributes( { showProgress: val } ) }
						/>
					</PanelRow>
					<PanelRow>
						<ToggleControl
							label={ __( 'Show tag filters', 'sp-security-checklist' ) }
							checked={ showFilters }
							onChange={ ( val ) => setAttributes( { showFilters: val } ) }
						/>
					</PanelRow>
				</PanelBody>

				<PanelBody title={ __( 'Accent Color', 'sp-security-checklist' ) } initialOpen={ false }>
					<ColorPicker
						color={ accentColor }
						onChange={ ( val ) => setAttributes( { accentColor: val } ) }
						enableAlpha={ false }
					/>
				</PanelBody>

				<PanelBody title={ __( 'Title', 'sp-security-checklist' ) } initialOpen={ false }>
					<TextControl
						label={ __( 'Block title', 'sp-security-checklist' ) }
						value={ title }
						onChange={ ( val ) => setAttributes( { title: val } ) }
					/>
				</PanelBody>
			</InspectorControls>

			<div { ...blockProps }>
				<div className="sp-scl-editor-preview">
					<div className="sp-scl-editor-header">
						<span className="sp-scl-shield">🛡</span>
						<div>
							<h3 className="sp-scl-editor-title">{ title || __( 'Plugin Security Checklist', 'sp-security-checklist' ) }</h3>
							<p className="sp-scl-editor-meta">
								{ totalCount } { __( 'checks', 'sp-security-checklist' ) } &nbsp;·&nbsp;
								<span className="sp-scl-critical-badge">{ criticalCount } { __( 'critical', 'sp-security-checklist' ) }</span>
							</p>
						</div>
					</div>

					<div className="sp-scl-stage-pills">
						{ showPrecommit && (
							<span className="sp-scl-pill sp-scl-pill--commit">
								{ __( 'Pre-commit', 'sp-security-checklist' ) }
							</span>
						) }
						{ showWporg && (
							<span className="sp-scl-pill sp-scl-pill--wporg">
								{ __( 'WP.org Submission', 'sp-security-checklist' ) }
							</span>
						) }
					</div>

					<p className="sp-scl-editor-note">
						{ __( 'Interactive checklist renders on the frontend. Configure stages and display options in the sidebar.', 'sp-security-checklist' ) }
					</p>

					{ visibleStages.map( ( stage ) => {
						const stageItems = visibleItems.filter( ( i ) => i.stage === stage );
						const sections = [ ...new Set( stageItems.map( ( i ) => i.section ) ) ];
						return (
							<div key={ stage } className="sp-scl-editor-stage">
								<h4 className={ `sp-scl-stage-label sp-scl-stage-label--${ stage }` }>
									{ STAGE_LABELS[ stage ] }
									<span className="sp-scl-stage-count">{ stageItems.length }</span>
								</h4>
								{ sections.map( ( sec ) => (
									<div key={ sec } className="sp-scl-editor-section">
										<span className="sp-scl-section-eyebrow">{ sec }</span>
										{ stageItems
											.filter( ( i ) => i.section === sec )
											.slice( 0, 2 )
											.map( ( item ) => (
												<div key={ item.id } className="sp-scl-editor-item">
													<span className="sp-scl-editor-checkbox" style={ { borderColor: accentColor } } />
													<span className="sp-scl-editor-item-text">{ item.text }</span>
													{ item.tags.includes( 'critical' ) && (
														<span className="sp-scl-tag sp-scl-tag--critical">Critical</span>
													) }
												</div>
											) ) }
										{ stageItems.filter( ( i ) => i.section === sec ).length > 2 && (
											<p className="sp-scl-editor-more">
												+{ stageItems.filter( ( i ) => i.section === sec ).length - 2 } { __( 'more…', 'sp-security-checklist' ) }
											</p>
										) }
									</div>
								) ) }
							</div>
						);
					} ) }
				</div>
			</div>
		</>
	);
}
