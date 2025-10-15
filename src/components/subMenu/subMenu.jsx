/*
 * This component is used to render
 * tab sub menu.
 */

import React from 'react';
import PropTypes from 'prop-types';

import './subMenu.less';

const SubMenu = (props) => {
	const setSubMenuTabId = (e, item) => {
		e.preventDefault();
		if (!item.disabled) {
			props.onSetSubMenuTabId(item.tabId);
		}
	};

	const renderSubMenu = () => {
		if (props.subMenu && props.subMenu.length > 0) {
			return props.subMenu.map((item, i) => {
				return (
					<div key={`sub-menu-item-${item.id}-${i}`}
						className={`d-flex align-items-center
						justify-content-center sub-menu-item py-3 px-2
						${(props.selectedSubMenu === item.tabId) ?
						'active' : ''}
						${item.disabled ?
						'disabled' : ''}`}
						onClick={(e) => setSubMenuTabId(e, item)}>
						<a href="javascript:void(0)">
							{item.text}
						</a>
					</div>
				);
			});
		} else {
			return null;
		}
	};

	return (
		<div className={'sub-menu-container'}>
			<div className="d-flex sub-menu">
				{renderSubMenu()}
			</div>
			<div className="main-panel mt-3">
				{props.children}
			</div>
		</div>
	);
};

SubMenu.propTypes = {
	children: PropTypes.element,
	tabId: PropTypes.string.isRequired,
	selectedSubMenu: PropTypes.string.isRequired,
	onSetSubMenuTabId: PropTypes.func.isRequired,
	subMenu: PropTypes.arrayOf(PropTypes.shape({
		id: PropTypes.string.isRequired,
		text: PropTypes.string.isRequired,
		disabled: PropTypes.bool,
		tabId: PropTypes.string,
		showHeaderLinks: PropTypes.bool
	}))
};

SubMenu.defaultProps = {
	tabId: 'myDocuments',
	selectedSubMenu: 'myDocuments',
	subMenu: {
		id: '3',
		text: 'My Documents',
		disabled: false,
		tabId: 'myDocuments',
		showHeaderLinks: false
	}
};

export default SubMenu;
