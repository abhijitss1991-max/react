/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by infinite Corporation.
 */

import React, { Component } from 'react';
import {
	Navbar,
	Nav,
	NavDropdown,
	Accordion,
	Card
} from 'react-bootstrap';
import { NavLink, withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import './header.less';

import Storage from '../../utils/storage';
import CONFIG from '../../config/index.js';
import { isAuthenticated } from '../../utils/authenticate';
import {
	fetchAuthIdleTimeoutData
} from '../../actions/authIdleTimeout/authIdleTimeoutActions';
import JSONSteps from '../../containers/wizard/jsonSteps';
import ApealJSONSteps from '../../containers/wizard_appeal/appealJSONSteps';
import { WizardProviderInstance } from "../../containers/wizard/contextProvider";
import { ApealWizardProviderInstance } from "../../containers/wizard_appeal/appealContextProvider";
import { getLangBasedJsonforHeader } from "../../containers/wizard/moduleLevelJSONs/headerJSON";
import {getLangCdTxtJson} from '../../containers/wizard/moduleLevelJSONs/pageTemplateJson';
import CustomModal from '../../components/modal/customModal';

export class Header extends Component {

	state = {
		isNavbarOpen: false,
		defaultLang: '',
		isMobileView: false,
		accordians: null,
		sidebarScrollableHeight: 0,
		newWizard : getLangBasedJsonforHeader(),
		apealWizard: getLangBasedJsonforHeader()
	}
	componentDidMount() {
		if (Storage.getItem('defaultLang')) {
		/* istanbul ignore next */
			this.setState({ defaultLang: Storage.getItem('defaultLang')});
		} else if (this.props.content.languageDetails &&
			this.props.content.languageDetails.defaultLang
			&& this.props.content.languageDetails.defaultLang.title) {
			this.setState({ defaultLang: this.props
				.content.languageDetails.defaultLang.title });
		}

		this.setState({newWizard: getLangBasedJsonforHeader()})

		this.setMobileView();
		this.setSidebarScrollableHeight();
		window.addEventListener('resize',/* istanbul ignore next */ () => {
			this.setMobileView();
			this.setSidebarScrollableHeight();
		});
	}

	setMobileView = () => {
		const innerWidth = window.innerWidth;
		if (innerWidth < 992) {
		/* istanbul ignore next */
			this.setState({isMobileView: true});
		} else {
			this.setState({isMobileView: false});
		}
	}

	setSidebarScrollableHeight = () => {
		const innerHeight = window.innerHeight;
		const headerHeight = document.querySelector('.header-container') && document.querySelector('.header-container').offsetHeight;
		this.setState({
			sidebarScrollableHeight: innerHeight - headerHeight
		});
	}

	toggleSideNavigation = () => {
		this.setState({ isNavbarOpen: !this.state.isNavbarOpen });
	}

	closeNavigationMenu = () => {
		this.setState({ isNavbarOpen: false });
	}

	/* added below method to check  form data is saved or not before moving to other pages, 
	  this will be used inside work flow*/
	  /* istanbul ignore next */
	onDataLoss = (e,item,isSubMenu) =>{ 
		if(item.href.toLowerCase() !== '/help'){
			let steps = [], isSaved;
			if(Storage.getItem('appealWizard')) {
				steps = ApealWizardProviderInstance.state.steps;
				isSaved	= ApealWizardProviderInstance.state.isSaved;
			} else if(Storage.getItem('newWizard')) {
				steps = WizardProviderInstance.state.steps;
				isSaved	= WizardProviderInstance.state.isSaved;
			}
			e.preventDefault();
			this.item = item;		
			
			let isModified= false;
			let isModifiedData = steps ? steps.filter((s, i) => s.modified===true) :[];
			if(isModifiedData && isModifiedData.length>0){
				isModified=true
			}
			if(!isSaved && isModified){		
				this.setState({dataEditConfirm:true})
			}else{
				this.onToggleDataConfirmModal();
				if(isSubMenu){
					this.navigate(item)
				}else{
					if(item.href === '#' || item.href === ''){
						this.setState({isNavbarOpen: false});
					}else{
						this.closeNavigationMenu
						this.props.history.push(item.href)
					}				
				}			
			}
		}
	}
	/* istanbul ignore next */
	onToggleDataConfirmModal = () =>{
		this.setState({dataEditConfirm:false})
		if(this.item.href === '#' || this.item.href === ''){
			this.setState({isNavbarOpen: false});
		}
		else {
			this.closeNavigationMenu
			this.props.history.push(this.item.href);
		}
	}
	/* istanbul ignore next */
	onToggleDataConfirmCloseModal = () =>{
		this.setState({dataEditConfirm:false})
	}

	isExternalLink = (href) => {
		const pattern = new RegExp('^(https?:\\/\\/)?'+ // protocol
			'((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)+[a-z]{2,}|'+ // domain name
			'((\\d{1,3}\\.){3}\\d{1,3}))'+ // OR ip (v4) address
			'(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*'+ // port and path
			'(\\?[;&a-z\\d%_.~+=-]*)?'+ // query string
			'(\\#[-a-z\\d_]*)?$','i'); // fragment locator
		return !!pattern.test(href);
	}

	shouldGetHighlighted = (href) => {
		const { location } = this.props;
		let highlighted = '';

		const childPages = {
			'/login': [
				'/forgot-password',
				'/forgot-userid'
			],
			'/home': [
				'/user/dashboard',
				// '/user/welcome-introduction',
				'/eligibility-questions',
				'/summary',
				'/eligibility-result'
			]
		};

		if (location.pathname === href) {
		/* istanbul ignore next */
			highlighted = 'highlight';
		} else {
			for (const route in childPages) {
				if (href === route && childPages[route].includes(location.pathname)) {
				/* istanbul ignore next */
					highlighted = 'highlight';
					break;
				} else {
					highlighted = '';
				}
			}
		}

		return highlighted;
	}

	renderLogo() {
		if(JSON.parse(Storage.getItem('appealWizard')) !== true || JSON.parse(Storage.getItem('appealWizard')) == null) {
			if (this.props.content.logoDetails
			&& this.props.content.logoDetails.items
			&& this.props.content.logoDetails.items.length > 0) {
			return this.props.content.logoDetails.items.map((item, i) => {
				return (item.id && item.url) ? (
					<a
						href={(item.href || '')}
						target={(item.target || '_blank')}
						key={`logo-${i}-${(item.id || '')}`}>
						<img src={item.url}
							className="d-inline-block align-top header-logo"
							alt={item.altText || ''}
							title={item.title || ''}
						/>
					</a>
				) : '';
			});
		} else {
			return null;
		}
	} else {
		let tempLogo = {};
		this.state.newWizard && this.state.newWizard.map((appealItem,itemIndex) => {
			appealItem.logoDetails && appealItem.logoDetails.items && appealItem.logoDetails.items.map((logoItem, i) => {
				if(logoItem.type && logoItem.type === 'logo') {
					tempLogo = logoItem;
				} 
			});
			
		});
		return (
			<a
				href={(tempLogo.href || '')}
				target={(tempLogo.target || '_blank')}
				key={`logo-${(tempLogo.id || '')}`}>
					<img src={tempLogo.url}
					className="d-inline-block align-top header-logo"
					alt={tempLogo.altText || ''}
					title={tempLogo.title || ''}
				/>
			</a> 
		);
	}
	}

	renderLanguageItems() {
		let languageId = CONFIG.defaultLang;
		if (Storage.getItem('defaultLangCode')) {
			if(Storage.getItem('appealWizard')) {
				/* istanbul ignore next */
				languageId = 'en';
			} else {
				/* istanbul ignore next */
				languageId = Storage.getItem('defaultLangCode');
			}
		}
		
		if (this.props.content.languageDetails
			&& this.props.content.languageDetails.options
			&& this.props.content.languageDetails.options.length > 0) {
			return this.props.content.languageDetails.options
				.map((option, i) => {					
					return (option.value && option.title) ? (
						<NavDropdown.Item
							key={`lang-${i}-${(option.value || '')}`}
							href=""
							onClick={/* istanbul ignore next */() => this.setLanguage(option)}
							className={`${(languageId === option.value)
								? 'selected' : ''}`}>
							{option.title || ''}
						</NavDropdown.Item>) : '';
				});
		} else {
			return null;
		}
	}

	renderMenuItems() {
		if(JSON.parse(Storage.getItem('newWizard')) !== true || JSON.parse(Storage.getItem('newWizard')) == null || this.props.disableLangChangeEffect){
			if (this.props.content.navigationDetails && this.props.content.navigationDetails.items && this.props.content.navigationDetails.items.length > 0) {
				return this.props.content.navigationDetails.items.map((item, i) => {
					return (item.id && item.text && (!isAuthenticated() || (isAuthenticated() && item.href !== '/login' && item.href !== '/create-account'))) ? (
						<React.Fragment key={`menu-${i}-${(item.id || '')}`}>
							{this.isExternalLink(item.href) &&
								<a href={item.href || ''}
									className={`text-uppercase
									font-weight-bold nav-link
									${this.shouldGetHighlighted(item.href)}`}
									target={item.target || ''}
									role="button"
									onClick={this.closeNavigationMenu}>
									{item.text || ''}
								</a>
							}
							{!this.isExternalLink(item.href) &&
								<React.Fragment>
									{(!item.subMenu ||
									(item.subMenu && item.subMenu.length === 0)) &&
										<NavLink
											to={item.href || ''}
											className={`text-uppercase
											font-weight-bold nav-link
											${this.shouldGetHighlighted(item.href)}`}
											target={item.target || ''}
											role="button"
											onClick={(item.href === '#' || 
											item.href === '' || this.props.showLoggedInHeader)
												? /* istanbul ignore next */(e) => {
													e.preventDefault();
													this.setState({
														isNavbarOpen: false
													});	
												}:
												this.closeNavigationMenu}>
											{item.text || ''}
										</NavLink>
									}
								{item.subMenu && item.subMenu.length > 0 && isAuthenticated() &&
										<React.Fragment>
											{!this.state.isMobileView &&
												<NavDropdown
													title={item.text || ''}
													id={`sub-menu-${i}-${(item.id || '')}`}
													className={`rounded-sm
												font-weight-bold text-center dropdown nav-item sub-menu ${this.shouldGetHighlighted(item.href)}`}
													onClick={this.closeNavigationMenu}>
													{this.renderSubMenuItems(item.subMenu,false)}
												</NavDropdown>
											}
											{this.state.isMobileView &&
												<Card key={`sub-menu-${i}-${item.id}`}>
													<Accordion defaultActiveKey="0">
														<Accordion.Toggle
															as={Card.Header}
															eventKey={item.id}
												onClick={/* istanbul ignore next */() => this.toggleAccordian(i)}
															className={`${(this.state.accordians &&
																this.state.accordians[`accordian-${i}`]) ? 'active' : ''}`}>
															{item.text}
															<div className={(this.state.accordians &&
																	this.state.accordians[`accordian-${i}`]) ?
																'accordian-open' : 'accordian-close'}>
															</div>
														</Accordion.Toggle>
														<Accordion.Collapse
															eventKey={item.id}>
															<React.Fragment>
																{this.renderSubMenuItems(item.subMenu,false)}
															</React.Fragment>
														</Accordion.Collapse>
													</Accordion>
												</Card>
											}
										</React.Fragment>
									}
								</React.Fragment>
							}
						</React.Fragment>) : '';
				});
			} else {
				return null;
			}
		} else {
			if (this.state.newWizard && this.state.newWizard.length > 0) {
				return this.state.newWizard.map((item, i) => {
					return (item.id && item.text && (!isAuthenticated() || (isAuthenticated() && item.href !== '/login' && item.href !== '/create-account'))) ? (
						<React.Fragment key={`menu-${i}-${(item.id || '')}`}>
							{this.isExternalLink(item.href) &&
								<a href={item.href || ''}
									className={`text-uppercase
									font-weight-bold nav-link
									${this.shouldGetHighlighted(item.href)}`}
									target={item.target || ''}
									role="button"
									onClick={this.closeNavigationMenu}>
									{item.text || ''}
								</a>
							}
							{!this.isExternalLink(item.href) &&
								<React.Fragment>
									{(!item.subMenu ||
									(item.subMenu && item.subMenu.length === 0)) &&
										<NavLink
											to={item.href || ''}
											className={`text-uppercase
											font-weight-bold nav-link
											${this.shouldGetHighlighted(item.href)}`}
											target={item.target || ''}
											role="button"
											onClick={(e)=>{this.onDataLoss(e,item,false)}}
											>
											{item.text || ''}
										</NavLink>
									}
								{item.subMenu && item.subMenu.length > 0 && isAuthenticated() &&
										<React.Fragment>
											{!this.state.isMobileView &&
												<NavDropdown
													title={item.text || ''}
													id={`sub-menu-${i}-${(item.id || '')}`}
													className={`rounded-sm
												font-weight-bold text-center dropdown nav-item sub-menu ${this.shouldGetHighlighted(item.href)}`}
													onClick={this.closeNavigationMenu}>
													{this.renderSubMenuItems(item.subMenu,true)}
												</NavDropdown>
											}
											{this.state.isMobileView &&
												<Card key={`sub-menu-${i}-${item.id}`}>
													<Accordion defaultActiveKey="0">
														<Accordion.Toggle
															as={Card.Header}
															eventKey={item.id}
												onClick={/* istanbul ignore next */() => this.toggleAccordian(i)}
															className={`${(this.state.accordians &&
																this.state.accordians[`accordian-${i}`]) ? 'active' : ''}`}>
															{item.text}
															<div className={(this.state.accordians &&
																	this.state.accordians[`accordian-${i}`]) ?
																'accordian-open' : 'accordian-close'}>
															</div>
														</Accordion.Toggle>
														<Accordion.Collapse
															eventKey={item.id}>
															<React.Fragment>
																{this.renderSubMenuItems(item.subMenu,true)}
															</React.Fragment>
														</Accordion.Collapse>
													</Accordion>
												</Card>
											}
										</React.Fragment>
									}
								</React.Fragment>
							}
						</React.Fragment>) : '';
				});
			} else {
				return null;
			}
		}
		
	}

	toggleAccordian = (i) => {
		let accordians;
		/* istanbul ignore if */
		if(this.state.accordians) {
			accordians = {...this.state.accordians};
			for (const accordian in accordians) {
				if(accordian !== `accordian-${i}`) {
					accordians[accordian] = false;
				}
			}
			accordians[`accordian-${i}`] = !accordians[`accordian-${i}`];
		} else {
			accordians = {};
			accordians[`accordian-${i}`] = true;
		}

		this.setState({
			accordians: accordians
		});
	}

	navigate = (subMenu) => {
		if (subMenu.target === '_blank') {
		/* istanbul ignore next */
			window.open(subMenu.href);
		} else {
			if (this.isExternalLink(subMenu.href)) {
			/* istanbul ignore next */
				window.location.href = subMenu.href;
			} else {
				this.props.history.push(subMenu.href);
			}
		}
	}
/* istanbul ignore next */
	renderSubMenuItems(subMenu,isWorkFlow) {
		if (subMenu.length > 0) {
			return subMenu.map((item, i) => {
				return (item.text) ? (
					<React.Fragment key={`sub-menu-${i}-${(item.id || '')}`}>
						{!this.state.isMobileView &&
								<NavDropdown.Item
									href=""
									//onClick={() => this.navigate(item)}
									onClick={(e)=>{isWorkFlow ? this.onDataLoss(e,item,true):this.navigate(item)}}
									className={''}>
									{item.text.toUpperCase() || ''}
								</NavDropdown.Item>
						}
						{this.state.isMobileView &&
						<NavLink
							to={item.href || ''}
							className="text-uppercase"
							target={item.target || ''}
							role="button"
							onClick={(item.href === '#' ||
							item.href === '')
								? (e) => {
									e.preventDefault();
									this.setState({
										isNavbarOpen: false
									});
								}:
								this.closeNavigationMenu}>
							<Card.Body>
								{item.text}
							</Card.Body>
						</NavLink>
						}
					</React.Fragment>
				) : '';
			});
		} else {
			return null;
		}
	}

	renderNavDropDown(idPrefix) {
		let title = (this.state.defaultLang.length <= 10) ?
		this.state.defaultLang.toUpperCase() :
		`${this.state.defaultLang.substr(0, 7).toUpperCase()}...`;

		if(Storage.getItem('appealWizard')) {
			title = 'English'.toUpperCase();
		}
		return (
			<NavDropdown
				title={title}
				id={`${idPrefix}-basic-nav-dropdown`}
				className="rounded-sm
				font-weight-bold bg-language text-center dropdown nav-item"
				onClick={this.closeNavigationMenu}>
				{this.renderLanguageItems()}
			</NavDropdown>
		);
	}

	changeLanguageForSteps = (oldJson,newJson) =>{
		oldJson && oldJson.forEach(oldStep=>{
			newJson.forEach(newStep=>{
				if(oldStep.name===newStep.name){
					oldStep.module ? (oldStep.module.title = newStep.module.title) : null;
					oldStep.module ? (oldStep.module.name = newStep.module.name) : null;
					oldStep.subModule ? (oldStep.subModule = newStep.subModule) : null;
					oldStep.Dependency ? (oldStep.Dependency = newStep.Dependency) : null;
					oldStep.sections.forEach((oldSec,sId)=>{
						oldSec.caption ? (oldSec.caption = newStep.sections[sId].caption) : null;
						oldSec.Dependency ? (oldSec.Dependency = newStep.sections[sId].Dependency) : null;
						oldSec.text ? (oldSec.text = newStep.sections[sId].text) : null;
						oldSec.textHeader ? (oldSec.textHeader = newStep.sections[sId].textHeader) : null;
						oldSec.summaryHeader ? (newStep.sections[sId].summaryHeader ? oldSec.summaryHeader = newStep.sections[sId].summaryHeader : oldSec.summaryHeader) : null;
						oldSec.accordionName ? (newStep.sections[sId].accordionName ? oldSec.accordionName = newStep.sections[sId].accordionName : oldSec.accordionName) : null;
						oldSec.fields && oldSec.fields.forEach((oldfield,fId)=>{
							if(oldfield.subFields)
								fId = 0;
							oldfield.caption ? (oldfield.caption = (newStep.sections[sId].fields[fId] ? newStep.sections[sId].fields[fId].caption : null)) : null;
							oldfield.summaryCaption ? (newStep.sections[sId].fields[fId].summaryCaption ? oldfield.summaryCaption = newStep.sections[sId].fields[fId].summaryCaption : oldfield.summaryCaption) : null;
							oldfield.header ? (oldfield.header = (newStep.sections[sId].fields[fId] ? newStep.sections[sId].fields[fId].header : null)) : null;
							oldfield.placeholder ? (oldfield.placeholder = newStep.sections[sId].fields[fId].placeholder) : null;
							//below code is to change css class according to language JSONS
							oldfield.style ? (oldfield.style = (newStep.sections[sId].fields[fId] ? newStep.sections[sId].fields[fId].style : null)) : null;

							oldfield.initialValue ? (oldfield.initialValue = newStep.sections[sId].fields[fId].initialValue) : null ;
							oldfield.options ? oldfield.options = (newStep.sections[sId].fields[fId].options) : null ;
							oldfield.tooltipRequired ? (oldfield.tooltipRequired = newStep.sections[sId].fields[fId].tooltipRequired) : null;
							oldfield.accordionName ? (oldfield.accordionName = newStep.sections[sId].fields[fId].accordionName) : null;
							oldfield.validations && oldfield.validations.forEach((vObj,vId) => {
								vObj.message ? (vObj.message = newStep.sections[sId].fields[fId].validations[vId].message) : null;
							})
							if(oldfield.errorMessage){
								let errObj = newStep.sections[sId].fields[fId].validations && newStep.sections[sId].fields[fId].validations.filter(v=> v.validation === oldfield.errorType)[0];
								oldfield.errorMessage = errObj.message;
							}
							
							oldfield.subFields && oldfield.subFields.forEach((oldSubField,sfId)=>{
								oldSubField.subFieldHeader ? (oldSubField.subFieldHeader = (newStep.sections[sId].fields[fId].subFields[sfId] ? newStep.sections[sId].fields[fId].subFields[sfId].subFieldHeader : null)) : null;
								oldSubField.caption ? (oldSubField.caption = (newStep.sections[sId].fields[fId].subFields[sfId] ? newStep.sections[sId].fields[fId].subFields[sfId].caption : null)) : null;
								oldSubField.summaryCaption ? (newStep.sections[sId].fields[fId].subFields[sfId].summaryCaption ? oldSubField.summaryCaption = newStep.sections[sId].fields[fId].subFields[sfId].summaryCaption : oldSubField.summaryCaption) : null;
								//In below if condition "dynamic-add-button gq custom-width" class is added for Add/Remove button in GQ
								if(oldSubField.style && oldSubField.style.class && (oldSubField.style.class !== "accordion-remove-button" && oldSubField.style.class !== "dynamic-add-button gq custom-width"))
								oldSubField.style ? (oldSubField.style = (newStep.sections[sId].fields[fId].subFields[sfId] ? newStep.sections[sId].fields[fId].subFields[sfId].style : null)) : null;
								oldSubField.placeholder ? (oldSubField.placeholder = newStep.sections[sId].fields[fId].subFields[sfId].placeholder) : null;
								oldSubField.initialValue ? (oldSubField.initialValue = newStep.sections[sId].fields[fId].subFields[sfId].initialValue) : null ;
								
								if(oldSubField.component === "checkBoxList"){
									if(oldSubField.options.length > 0){
										oldSubField.options.forEach((val, index) => {
											val.label = newStep.sections[sId].fields[fId].subFields[sfId].options[index].label;
										})
									}
								}else{
									oldSubField.options ? oldSubField.options = (newStep.sections[sId].fields[fId].subFields[sfId].options) : null ;
								}
								oldSubField.tooltipRequired ? (oldSubField.tooltipRequired = newStep.sections[sId].fields[fId].subFields[sfId].tooltipRequired) : null;
								// need to check have inconsistency in JSOn for subfields
								oldSubField.validations && oldSubField.validations.forEach((vSfObj,vSfId) => {
									let sfvMsg = newStep.sections[sId].fields[fId].subFields[sfId].validations;
									vSfObj.message ? (vSfObj.message = sfvMsg && sfvMsg[vSfId] ? sfvMsg[vSfId].message : null) : null;
								}) 
								oldSubField.text ? (oldSubField.text = newStep.sections[sId].fields[fId].subFields[sfId].text) : null;
								oldSubField.headline && oldSubField.headline.text ? (oldSubField.headline.text = newStep.sections[sId].fields[fId].subFields[sfId].headline.text) : null;
								oldSubField.content && oldSubField.content.text ? (oldSubField.content.text = newStep.sections[sId].fields[fId].subFields[sfId].content.text) : null;
								if(oldSubField.errorMessage){
									let errObj = newStep.sections[sId].fields[fId].subFields[sfId].validations && newStep.sections[sId].fields[fId].subFields[sfId].validations.filter(v=> v.validation === oldSubField.errorType)[0];
									oldSubField.errorMessage = errObj.message;
								}
								oldSubField.customAttributes ? (oldSubField.customAttributes = newStep.sections[sId].fields[fId].subFields[sfId].customAttributes) : null;


							})
						})
					})
				}
			})
		})
		return oldJson;
	}
/* istanbul ignore next */
	setLanguage = (languageOption) => {
	/* istanbul ignore next */
		//Below if condition id to disable language change in Help module
		if (this.props.disableLangChangeEffect) {
			return false
		}
		if(Storage.getItem('appealWizard')) {
			return false;
		}
		if (Storage.getItem('defaultLangCode') !== languageOption.value) {
			this.setState({ defaultLang: languageOption.title }, () => {
				Storage.setItem('defaultLang', this.state.defaultLang);
				Storage.setItem('defaultLangCode', languageOption.value);
				this.props.onLanguageChange(languageOption);
				if (isAuthenticated()) {
					//this.props.fetchAuthIdleTimeoutData(languageOption.value);
				}

				/* The below code is written to retain the data entered in application when there is Language change */
				let oldJson = JSONSteps.steps;
				JSONSteps.getSteps().then(response=>{
					let newJson = response;
					oldJson = this.changeLanguageForSteps(oldJson,newJson);				
					/* code ends here */
					//JSONSteps.steps = JSON.parse(JSON.stringify(JSONSteps.getSteps().filter(x => x.ShouldBeRendered == true)));
					var mockJsonDate = getLangBasedJsonforHeader();
					this.setState({
						newWizard: mockJsonDate
					})
					WizardProviderInstance && WizardProviderInstance.setState({
						steps: oldJson
					  },() => { 
						  WizardProviderInstance.goToStep(WizardProviderInstance.state.currentStepIndex)
						  WizardProviderInstance.progressBarChanges(WizardProviderInstance.state.currentStepIndex,oldJson) 
						  WizardProviderInstance.dynamicSummaryPage(WizardProviderInstance.state.currentStepIndex)
						});
				});


				let oldApealJson = ApealJSONSteps.steps;
				ApealJSONSteps.getSteps().then(response=>{
					
					let newApealJson = response;
					oldApealJson = this.changeLanguageForSteps(oldApealJson,newApealJson);				
					/* code ends here */
					//JSONSteps.steps = JSON.parse(JSON.stringify(JSONSteps.getSteps().filter(x => x.ShouldBeRendered == true)));
					
					var mockApealJsonDate = getLangBasedJsonforHeader();
					this.setState({
						apealWizard: mockApealJsonDate
					});
					ApealWizardProviderInstance && ApealWizardProviderInstance.setState({
						steps: oldApealJson
					  },() => { 
						  ApealWizardProviderInstance.goToStep(ApealWizardProviderInstance.state.currentStepIndex)
						  
						});
				});

		
			});
		}
	}

	render() {
		this.templateContent = getLangCdTxtJson();
		return (
			<><Navbar
				expand="lg"
				fixed="top"
				className=
					{`${(this.props.config.theme || 'theme-background-light')}
					header-container ${(this.props.className || '')}
					${isAuthenticated() ?
				'd-flex flex-column align-items-center' : ''}`}
				id={this.props.config.id || ''}>
				{isAuthenticated() &&
					<div className="logged-user text-right">
						{/* Add authenticated user name here*/}
						{/* Additional props condition added for language conversion of menu items outside the workflow
						and inside the workflow */}
						{(JSON.parse(Storage.getItem('newWizard')) !== true || JSON.parse(Storage.getItem('newWizard')) == null) 
						&& this.props.content && this.props.content.welcomeMessage && this.props.content.welcomeMessage.text
						 ? this.props.content.welcomeMessage.text
						 : (this.state.newWizard && this.state.newWizard.length > 0 && this.state.newWizard[4].text) 
						 ? this.state.newWizard[4].text : ''}
						{' '}<strong>{Storage.getItem('firstName')}</strong>
					</div>
				}
				<div className={`d-flex header-content-center
				${isAuthenticated() ? 'logged-user-menu' : ''}`}>
					<Navbar.Brand>
						{this.renderLogo()}
					</Navbar.Brand>
					{this.state.isMobileView &&
						<React.Fragment>
							<div
								className="ml-auto pr-2
								pr-md-4 my-auto small-screen-only">
								{this.props.content.languageDetails &&
									this.renderNavDropDown('mobile')}
							</div>
							<button
								type="button"
								className="navbar-toggler collapsed
								my-auto my-md-0"
							onClick={/* istanbul ignore next */() => this.toggleSideNavigation()}>
								<span className="navbar-toggler-icon"></span>
								<span className="d-none">Toggle</span>
							</button>
							<div
								className={`navigation-overlay
							${((this.state.isNavbarOpen) ?
				'show-overlay' : '')}`}
								onClick={this.closeNavigationMenu}>
							</div>
							<div className={`sideNavigation
							${((this.state.isNavbarOpen) ?
				'sideNavigationOpen' : 'sideNavigationClose')}`}>
							<div className="scroll" style={{ height: `${this.state.sidebarScrollableHeight}px`}}>
									{this.renderMenuItems()}
								</div>
							</div>
						</React.Fragment>
					}
					<Navbar.Collapse className="ml-3">
						<div className="ml-auto navbar-nav">
							{this.renderMenuItems()}
						</div>
						{this.props.content.languageDetails &&
							this.renderNavDropDown('desktop')}
					</Navbar.Collapse>
				</div>
			</Navbar>
			{this.templateContent ? <CustomModal
			paragraph={this.templateContent.dataLoseMsg}
			title={this.templateContent.dataLoseTitle}
			onHide={() => {
				this.onToggleDataConfirmCloseModal();
			}}
			onModalButtonClick={() => {
				this.onToggleDataConfirmModal();
			}}
			primaryButton= {{
				id: '',
				href: '#',
				text: this.templateContent.removeMemOk,
				target: '_blank'
			}}
			show={this.state.dataEditConfirm}
			  secondaryButton={{
				  id: '',
				  href: '#',
				  text: this.templateContent.removeMemCancel,
				  target: '_blank'
			  }}
			  onSecondaryButtonClick={() => {
				  this.onToggleDataConfirmCloseModal();
			  }}
			closeLink={{
				image_url: '/src/resources/images/modal_close.png',
				altText: 'close',
				title: ''
			}}
		/> :null}
			</>
		);
	}
}

Header.propTypes = {
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	config: PropTypes.shape({
		id: PropTypes.string,
		align: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		])
	}).isRequired,
	content: PropTypes.shape({
		logoDetails: PropTypes.shape({
			items: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string.isRequired,
				url: PropTypes.string.isRequired,
				altText: PropTypes.string,
				title: PropTypes.string,
				href: PropTypes.string.isRequired,
				target: PropTypes.string
			})).isRequired
		}).isRequired,
		navigationDetails: PropTypes.shape({
			textAlign: PropTypes.string,
			items: PropTypes.arrayOf(PropTypes.shape({
				id: PropTypes.string.isRequired,
				text: PropTypes.string.isRequired,
				href: PropTypes.string.isRequired,
				target: PropTypes.string,
				highlight: PropTypes.bool,
				subMenu: PropTypes.arrayOf(PropTypes.shape({
					id: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					href: PropTypes.string.isRequired,
					target: PropTypes.string,
					highlight: PropTypes.bool,
					subMenu: PropTypes.array
				}))
			})).isRequired
		}).isRequired,
		languageDetails: PropTypes.shape({
			textAlign: PropTypes.string,
			defaultLang: PropTypes.shape({
				value: PropTypes.string.isRequired,
				title: PropTypes.string.isRequired
			}).isRequired,
			options: PropTypes.arrayOf(PropTypes.shape({
				value: PropTypes.string.isRequired,
				title: PropTypes.string.isRequired
			})).isRequired
		}).isRequired,
		welcomeMessage: PropTypes.shape({
			text: PropTypes.string
		})
	}).isRequired,
	onLanguageChange: PropTypes.func,
	className: PropTypes.string,
	username: PropTypes.string
};

Header.defaultProps = {
	config: {
		id: '1',
		align: 'center',
		theme: 'theme-background-light'
	},
	content: {
		logoDetails: {
			items: [
				{
					id: '1',
					url: '',
					altText: 'State Logo',
					title: 'State Logo',
					href: '',
					target: '_blank'
				}
			]
		},
		navigationDetails: {
			textAlign: 'right',
			items: [
				{
					id: '1',
					text: 'Home',
					href: '#home',
					target: '',
					highlight: true,
					subMenu: []
				},
				{
					id: '1',
					text: 'Login',
					href: '#login',
					target: '',
					highlight: false,
					subMenu: []
				},
				{
					id: '2',
					text: 'Create an account',
					href: '#createaccount',
					target: '',
					highlight: false,
					subMenu: []
				},
				{
					id: '3',
					text: 'Help',
					href: '#help',
					target: '',
					highlight: false,
					subMenu: []
				},
				{
					id: '4',
					text: 'About Us',
					href: '#aboutus',
					target: '',
					highlight: false,
					subMenu: []
				}
			]
		},
		languageDetails: {
			textAlign: 'right',
			defaultLang: {
				value: 'en',
				title: 'English'
			},
			options: [
				{
					"value": "en",
					"title": "English"
				},
				{
					"value": "vi",
					"title": "Tiếng Việt"
				},
				{
					"value": "uk",
					"title": "АНГЛІЙСЬКА"
				},
				{
					"value": "ru",
					"title": "русский"
				},
				{
					"value": "es",
					"title": "ESPAÑOLA"
				},
				{
					"value": "pt",
					"title": "Português"
				},
				{
					"value": "zh",
					"title": "英语"
				}
			]
		},
		welcomeMessage: {
			text: 'Welcome'
		}
	},
	onLanguageChange: () => {
		// Call api based on this param.
	},
	className: 'header',
	username: 'John'
};

const mapStateToProps = state => ({
	authIdleTimeoutData: state.authIdleTimeoutReducer
		.authIdleTimeoutData,
	loading: state.authIdleTimeoutReducer.loading,
	error: state.authIdleTimeoutReducer.error
});

const mapDispatchToProps = (dispatch) => bindActionCreators(
	{
		fetchAuthIdleTimeoutData
	},
	dispatch
);

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(Header));
