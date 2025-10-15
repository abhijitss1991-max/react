/*
 * This component is used to render
 * tab menu.
 */

import React from 'react';
import PropTypes from 'prop-types';
import {
	Card
} from 'react-bootstrap';

import SubMenu from '../subMenu/subMenu';

import './menu.less';

const Menu = (props) => {
	/* istanbul ignore next */
	const setMenuTabId = (e, item) => {
		e.preventDefault();
		if (!item.disabled) {
			props.onSetMenuTabId(item.tabId);
		}
	};
/* istanbul ignore next */
	const onSetSubMenuTabId = (tabId) => {
		props.onSetSubMenuTabId(tabId);
	};

	const renderMenu = () => {
		
		
		if (props.menu && props.menu.length > 0) {
			/**
		 * this change for iteration 0, because of not in scope
		 */	
			for(let i = 0; i < props.menu.length; i++){
				if(props.menu[i].tabId === "planProviderSelection"){
					props.menu.splice(2, 1);
				}
			}
			return props.menu.map((item, i) => {
				return (
					<div 
						key={`menu-item-${item.id}-${i}`}
						className={`d-flex align-items-center
						justify-content-center menu-item
						${(props.selectedMenu === item.tabId) ?
						'active' : ''}
						${item.disabled ?
						'disabled' : ''}`}
						onClick={/* istanbul ignore next */(e) => setMenuTabId(e, item)}>
						<a href="javascrip:void(0)" >
							{item.text}
						</a>
					</div>
				);
			});
		} else {
		/* istanbul ignore next */
			return null;
		}
	};

	const renderSubMenu = () => {
		let selectedMenu = null;
		if (props.menu && props.menu.length > 0) {
			for (const item of props.menu) {
				if (item.tabId === props.selectedMenu) {
					selectedMenu = item;
					break;
				}
			}
			if (selectedMenu &&
				selectedMenu.subMenu &&
				selectedMenu.subMenu.length > 0) {
			/* istanbul ignore next */
				return (
					<SubMenu
						subMenu={selectedMenu.subMenu}
						tabId={props.tabId}
						selectedSubMenu={props.selectedSubMenu}
						onSetSubMenuTabId={onSetSubMenuTabId}
						key={`sub-menu-render-${selectedMenu.id}`}>
						{props.children}
					</SubMenu>
				);
			} else {
			/* istanbul ignore next */
				return props.children;
			}
		} else {
		/* istanbul ignore next */
			return null;
		}
	};

	return (
		<div className={'menu-container'}>
			<div className="menu">
				{renderMenu()}
			</div>
			<Card>
				<div className="main-panel mt-3">
					{renderSubMenu()}
				</div>
			</Card>
		</div>
	);
};

Menu.propTypes = {
	tabId: PropTypes.string.isRequired,
	selectedMenu: PropTypes.string.isRequired,
	selectedSubMenu: PropTypes.string,
	onSetMenuTabId: PropTypes.func.isRequired,
	onSetSubMenuTabId: PropTypes.func.isRequired,
	children: PropTypes.element,
	menu: PropTypes.arrayOf(PropTypes.shape({
		id: PropTypes.string.isRequired,
		text: PropTypes.string.isRequired,
		disabled: PropTypes.bool,
		tabId: PropTypes.string,
		showHeaderLinks: PropTypes.bool,
		subMenu: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string.isRequired,
			text: PropTypes.string.isRequired,
			disabled: PropTypes.bool,
			tabId: PropTypes.string,
			showHeaderLinks: PropTypes.bool
		}))
	}))
};

Menu.defaultProps = {
	tabId: 'myDocuments',
	selectedMenu: 'inbox',
	selectedSubMenu: 'myDocuments',
	menu: {
		id: '1',
		text: 'Inbox',
		disabled: false,
		tabId: 'inbox',
		showHeaderLinks: false,
		subMenu: [
			{
				id: '2',
				text: 'Notifications',
				disabled: true,
				tabId: 'notifications',
				showHeaderLinks: false
			},
			{
				id: '3',
				text: 'My Documents',
				disabled: false,
				tabId: 'myDocuments',
				showHeaderLinks: false
			}
		]
	}
};

export default Menu;
