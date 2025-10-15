/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * This container holds the components for document upload page
 */
import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes, { array } from 'prop-types';
import htmlToReact from 'html-to-react';
import moment from 'moment';
import { bindActionCreators } from 'redux';

import Banner from '../../components/banner/banner';
import Header from '../../components/header/header';
import Footer from '../../components/footer/footer';
import ReactAux from '../../hoc/reactAux/reactAux';
import Loader from '../../components/loader/loader';
import Dashboard from '../../components/dashboard/dashboard';
import ErrorMessage from '../../components/errorMessage/errorMessage';

import * as fieldTypes from '../../constants/fieldTypes';

import DocumentUpload from '../../components/documentUpload/documentUpload';

import CustomModal from '../../components/modal/customModal';

import Storage from '../../utils/storage';

import CONFIG from '../../config/index';

import getUserReducerKeys from '../../reducers/userKeys';

import {
	uploadDocumentScanResult,
	fetchDocumentUploadPageData,
	fetchPersonList,
	uploadToSubmitDataSave,
	viewDocument,
	deleteDocument,
	uploadToSubmitSaveDataSave,
	setUploadDataValue,
	setDashboardBannerTextData,
	uploadToSubmitSetLanguage
} from '../../actions/documentUpload/documentUploadActions';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import Survey from '../../components/Survey/Survey';

class DocumentUploadContainer extends Component {
	constructor(props) {
		super(props);

		this.state = {
			tabId: 'inbox',
			selectedMenu: 'inbox',
			selectedSubMenu: 'myDocuments',
			hasAuthorizedRepresentative: false,
			showProgramSelectedModal: false,
			showVideo: false,
			fileDataID: '',
			fileName: '',
			fileMeta: {},
			fileSizeError: false,
			uploadedDocumentsError: false,
			submitDocumentsError: false,
			fileAllowedError: false,
			personName: '',
			docType: '',
			uploadDate: moment().format('MM/DD/YYYY'),
			filesData: [],
			submitErrors: [],
			showConfirmPopup: false,
			documentId: false,
			isRender: -1,
			isMobileView: false,
			showScanningPopup: false,
			showVirusEffectedFilePopup: false,
			failedFiles: [],
			showSaveUploadErrorModal: false,
			showUploadModal: false,
			showSaveAndErrorPopup: false,
			showSurveyModal:false,
			surveySwitchOff:true
		};
	}

	componentDidCatch(error, info) {
		this.hasError();
	}

	componentDidMount() {
		const { fetchPersonList, fetchDocumentUploadPageData } = this.props;

		// fetch the intial JSON
		if (Storage.getItem('defaultLangCode')) {
			fetchDocumentUploadPageData(Storage.getItem('defaultLangCode'));
		} else {
			fetchDocumentUploadPageData();
		}

		// fetch the person list
		fetchPersonList();

		this.setMobileView();
		window.addEventListener('resize', () => {
			this.setMobileView();
		});
	}

	setMobileView = () => {
		const innerWidth = window.innerWidth;
		if (innerWidth < 992) {
			this.setState({ isMobileView: true });
		} else {
			this.setState({ isMobileView: false });
		}
	}

	// shouldComponentUpdate(nextProps, nextState)
	// {
	//   return nextState.isRender
	// }

	render() {
		const {
			loading,
			error,
			documentUploadData,
			personData,
			personList
		} = this.props;
		return (
			<React.Fragment>
				{loading ? (
					<Loader />
				) : (
						<React.Fragment>
							{/* error && personList.length === 0 ? (
								<ErrorMessage text={error} />
							) :  */(
									<React.Fragment>
										{documentUploadData && documentUploadData.content.header ? (
											<Header
												{...documentUploadData.content.header}
												onLanguageChange={this.fetchDocumentUpload}
											/>
										) : (
												''
											)}

										{documentUploadData && documentUploadData.content.banner ? (
											<Banner
												config={documentUploadData.content.banner.config}
												content={documentUploadData.content.banner.content}
												onModalButtonClick={this.modalButtonClick}
											/>
										) : (
												''
											)}
										{documentUploadData &&
											documentUploadData.content.DocumentsToUpload ? (
												<Dashboard
													tabId={this.state.tabId}
													selectedMenu={this.state.selectedMenu}
													selectedSubMenu={this.state.selectedSubMenu}
													onSetMenuTabId={this.onSetMenuTabId}
													onSetSubMenuTabId={this.onSetSubMenuTabId}
													{...documentUploadData.content.DocumentsToUpload}
												>
													<React.Fragment>
														<React.Fragment>
															<DocumentUpload
																content={
																	documentUploadData.content.DocumentsToUpload.content
																}
																personData={personData}
																personList={personList}
																uploadedDocData={this.props.uploadedDocData}
																uploadSubmitData={this.props.uploadSubmitData}
																state={{ ...this.state }}
																deleteUploadedFile={this.deleteUploadedFile}
																setValue={this.setValue}
																setFileMeta={this.setFileMeta}
																handleAddMoreButton={this.handleAddMoreButton}
																handleUploadToSubmit={this.handleUploadToSubmit}
																handleChangeOfUploadedDoc={
																	this.handleChangeOfUploadedDoc
																}
																handleViewDocument={this.handleViewDocument}
																handleDeleteDocument={this.handleDeleteDocument}
																matchChecked={this.matchChecked}
																handleSubmitDocuments={this.handleSubmitDocuments}
																hasError={this.hasError}
																backToMyDocuments={this.backToMyDocuments}
																handleClickOfUploadedDoc={
																	this.handleClickOfUploadedDoc
																}
																isRender={this.state.isRender}
																handleCloseOfUploadedDoc={
																	this.handleCloseOfUploadedDoc
																}
																isMobileView={this.state.isMobileView}
															/>
															{this.showModal(
																(this.state.showSaveAndErrorPopup === false) ? documentUploadData.content.DocumentsToUpload.content
																	.uploadDocumentPopup.successMessage : '',
																'showUploadModal',
																false,
																true

															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.submitDocumentPopup.successMessage,
																'showSubmitModal'
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.fileSizeErrorPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.fileSizeErrorPopup.errorMessage
																	: '',
																'fileSizeError',
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.fileAllowedErrorPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.fileAllowedErrorPopup.errorMessage
																	: '',
																'fileAllowedError',
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.deleteDocumentPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.deleteDocumentPopup.errorMessage
																	: '',
																'showConfirmPopup',
																true,
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.showSubmitWarningPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.showSubmitWarningPopup.errorMessage
																	: '',
																'submitDocumentsError',
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.showUploadedDocumentsWarningPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.showUploadedDocumentsWarningPopup.errorMessage
																	: '',
																'uploadedDocumentsError',
																true,
																true
															)}
															{this.showModal(
																this.props.apiErrorMsg,
																'apiError',
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.showSaveUploadErrorPopup &&
																	this.state.failedFiles &&
																	this.state.failedFiles.length
																	? documentUploadData.content.DocumentsToUpload
																		.content.showVirusEffectedFilePopup.errorMessage
																	: documentUploadData.content.DocumentsToUpload.content.showVirusEffectedFilePopup.errorMessage,
																'showSaveUploadError',
																true
															)}
															{this.showModal(
																this.state.showSaveUploadErrorModal ? documentUploadData.content.DocumentsToUpload.content.showVirusEffectedFilePopup.errorMessage : '',
																'showSaveUploadErrorModal',
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.showScanningPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.showScanningPopup.errorMessage
																	: '',
																'showScanningPopup',
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.showVirusEffectedFilePopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.showVirusEffectedFilePopup.errorMessage
																	: '',
																'showVirusEffectedFilePopup',
																true,
																true
															)}
															{this.showModal(
																documentUploadData.content.DocumentsToUpload.content
																	.showSaveAndErrorPopup
																	? documentUploadData.content.DocumentsToUpload
																		.content.showSaveAndErrorPopup.errorMessage
																	: '',
																'showSaveAndErrorPopup',
																true,
																true
															)}
														</React.Fragment>
													</React.Fragment>
												</Dashboard>
											) : (
												<Loader />
											)}
										{documentUploadData && documentUploadData.content.footer ? (
											<Footer {...documentUploadData.content.footer} />
										) : (
												''
											)}
										{this.state.showSurveyModal ? this.renderSurveyModal(this.state.showSurveyModal) : ""}
									</React.Fragment>
								)}
						</React.Fragment>
					)}
			</React.Fragment>
		);
	}

	fetchDocumentUpload = languageOption => {
		this.props.fetchDocumentUploadPageData(languageOption.value).then(() => {
			this.props.uploadToSubmitSetLanguage(
				this.props.documentUploadData.content.DocumentsToUpload.content
					.DocumentsToUploadTable
			);
		});
	};

	/* onSetMenuTabId = tabId => {
		if (tabId == 'home') {
			this.props.history.push('/user/dashboard');
		}
	}; */

	onSetMenuTabId = tabId => {
		
		if (tabId == 'home') {
			this.props.history.push('/user/dashboard');
		} else {
			this.props.history.push('/user/dashboard', {
				setSubTabFromUploadDoc: true,
				selectMainTabId: tabId
			});
		}		
	};
	onSetSubMenuTabId = (tabId) => {
		
		if(tabId === 'myDocuments') {
			this.props.history.push('/user/dashboard', {
				setTabFromUploadDoc: true,
				selectTabId: 'myDocuments'
			});
		} else {
			this.props.history.push('/user/dashboard', {
				setSubTabFromUploadDoc: true,
				selectMainTabId: tabId
			});
		}
		
	}
	setValue = e => {
		let targetValue = e.target.value;
		if (e.target.name === 'isUploadedDocSelected') {
			if (!targetValue || targetValue === 'false') {
				targetValue = true;
			} else {
				targetValue = false;
			}
		}
		this.setState({ [e.target.name]: targetValue });
	};

	setFileMeta = (e) => {
		e.persist();
		//	e.stopPropagation();
		//  e.preventDefault();
		const file = e.target.files[0];
		if (file === null || typeof file === 'undefined') {
			//this.setState({ fileAllowedError: true, [e.target.name]: false })
			return;
		}
		if (!this.validFileExtension(e.target.value)) {
			this.setState({ fileAllowedError: true, [e.target.name]: false });
			return;
		}

		const fileSize = typeof file.size !== 'undefined' ? Math.round((file.size / 1024)) : 50000;
		if (fileSize > CONFIG.uploadDocument.fileSize) {
			this.setState({ fileSizeError: true, [e.target.name]: false });
			return;
		}

		// Restricting upload filename from having forward and backward slash semicolon
		/* Restricting upload filename from having more than 2 dots, also two dots are only alowed
		when the first dot serve as a version marker of file and the dot should have a number preceeding it as well as succeedind it. */
		// if(file && file.name.indexOf('\\') > -1){
		// 	this.setState({ showVirusEffectedFilePopup: false, showSaveUploadErrorModal: true});
		// 	return;
		// } else if(file && file.name.indexOf('/') > -1){
		// 	this.setState({ showVirusEffectedFilePopup: false, showSaveUploadErrorModal: true});
		// 	return;
		// } else if(file && file.name.indexOf(';') > -1){
		// 	this.setState({ showVirusEffectedFilePopup: false, showSaveUploadErrorModal: true});
		// 	return;
		// } else if(file && file.name.split(".").length - 1 === 2){
		// 	let fileName = file.name
		// 	let prevIndex = fileName.indexOf(".") - 1;
		// 	let nextIndex = fileName.indexOf(".") + 1;
		// 	let prevDigit = parseInt(fileName[prevIndex])
		// 	let nextDigit = parseInt(fileName[nextIndex])
		// 	if(isNaN(prevDigit) || isNaN(nextDigit)){
		// 		this.setState({ showVirusEffectedFilePopup: false, showSaveUploadErrorModal: true});
		// 		return;
		// 	}
		// } else if(file && file.name.split(".").length - 1 > 2){
		// 	this.setState({ showVirusEffectedFilePopup: false, showSaveUploadErrorModal: true});
		// 	return;
		// }
		
		this.setState({
			showScanningPopup: true
		});
		this.setValue(e);

		const fd = new FormData();
		fd.append('file', e.target.files[0]);
		this.props.uploadDocumentScanResult(fd)
			.then((uploadDocumentScanData) => {
				if (uploadDocumentScanData.statusCode === 200) { 
					this.setState({
						fileDataID: uploadDocumentScanData.data_id,
						showScanningPopup: false
					});
					this.setState({
						fileMeta: file
					});
					return;
				} else {
					this.setState({
						showScanningPopup: false,
						showVirusEffectedFilePopup: true,
						[e.target.name]: false
					});
					return;
				}
			});
	}

	validFileExtension(file) {
		const fileExtensions = CONFIG.uploadDocument.fileAllowed;

		if (fileExtensions.length) {
			const reg = fileExtensions.join('|');

			const val = file.toLowerCase(),
				regex = new RegExp(`(.*?)\.(${reg})$`);

			return regex.test(val);
		}

		return false;
	}

	handleAddMoreButton = e => {
		const { fileDataID, fileName, fileMeta, personName, docType, uploadDate } = this.state;
		const filesData = [
			...this.state.filesData,
			{ file: fileMeta, fileDataID, fileName, personName, docType, uploadDate }
		];

		this.setState({
			filesData,
			fileName: '',
			fileMeta: {},
			personName: '',
			docType: ''
		});
	};

	deleteUploadedFile = key => {
		const { filesData } = this.state;
		filesData.splice(key, 1);
		this.setState({ filesData });
	};

	handleUploadToSubmit = e => {
		const { filesData } = this.state;
		const fd = new FormData();
		const fileNames = [];
		const failedFiles = [];
		filesData.forEach(fileData => {
			if (parseInt(fileData.file.size) > 0) {
				fd.append('file', fileData.file);

				fd.append(
					'data',
					JSON.stringify({
						data_id: fileData.fileDataID,
						personName: fileData.personName,
						fileName: fileData.fileName,
						docType: fileData.docType,
						uploadDate: fileData.uploadDate
					})
				);

				const fName = fileData.fileName.split('\\').pop();
				fileNames.push(fName);
			} else {
				failedFiles.push(fileData);

			}
		});
		this.setState({ failedFiles: failedFiles }, () => {
			const { uploadToSubmitDataSave } = this.props;
			if (failedFiles.length !== filesData.length) {
				uploadToSubmitDataSave(
					'',
					fd,
					this.props.uploadSubmitData.length + 1,
					this.props.documentUploadData.content.DocumentsToUpload.content
						.DocumentsToUploadTable,
					fileNames,
					this.props.trackingId
				).then(res => {
					if(res){
						if (res.statusCode === 200) {
							if (failedFiles.length !== 0) {
								this.setState({ filesData: failedFiles });
								this.setState({ showSaveAndErrorPopup: true, showUploadModal: false });
							} else {
								this.setState({ filesData: [] });
								this.setState({ showSaveAndErrorPopup: false, showUploadModal: true });
							}
						}else if(res.statusCode === 204){
							let allFiles = this.state.filesData;
							let saveFailedFiles = res.failedFiles;
							let aList = [];
							for(let i=0;i<allFiles.length;i++){																
								for(let f=0;f<saveFailedFiles.length;f++){
									if (saveFailedFiles[f].d.data_id === allFiles[i].fileDataID) {
										aList.push(allFiles[i]);
									}
								}								
							}
							
							this.setState({ showSaveAndErrorPopup: true,filesData:aList});
						}
					}
				
				});
			} else {
				this.setState({ showSaveUploadErrorModal: true });
				return;
			}
		});

	};

	handleChangeOfUploadedDoc = (e, rowId) => {
		const targetValue = e.target.value;

		const { setUploadDataValue } = this.props;

		const uploadedDocData = this.props.uploadedDocData.map(o => ({ ...o }));
		let uploadSubmitData = this.props.uploadSubmitData.map(o => ({ ...o }));

		const currentAr = uploadedDocData.find(element => element.id === rowId);
		if (e.target.name === 'isUploadedDocSelected') {
			if (!targetValue || targetValue === 'false') {
				uploadSubmitData.push(currentAr);
			} else {
				uploadSubmitData = uploadSubmitData.filter(
					submitRow => submitRow.id !== rowId
				);
			}
		}
		if (e.target.name === 'programName') {
			if (!uploadSubmitData.find(element => element.id === rowId)) {
				uploadSubmitData.push(currentAr);
			}
			uploadedDocData.forEach((element, key) => {
				const selectedRow = element;
				if (element.id === rowId) {
					selectedRow.programName = targetValue;
					uploadedDocData[key] = selectedRow;
				}
			});
			uploadSubmitData.forEach((element, key) => {
				const selectedRow = element;
				if (element.id === rowId) {
					selectedRow.programName = targetValue;
					uploadSubmitData[key] = selectedRow;
				}
			});

			setUploadDataValue('uploadedDocData', uploadedDocData);
		}

		setUploadDataValue('uploadSubmitData', uploadSubmitData);

		this.setState({ isRender: rowId });
	};

	handleClickOfUploadedDoc = (e, rowId) => {
		this.setState({ isRender: rowId });
	};

	handleCloseOfUploadedDoc = (e, rowId) => {
		this.setState({ isRender: -1 });
		const { uploadSubmitData } = this.props;

		const submitErrors = [];

		uploadSubmitData.forEach(submitRow => {
			if (!submitRow.programName.length) {
				submitErrors.push(submitRow);
			}
		});

		this.setState({ submitErrors });
	};

	matchChecked = rowId => {
		const uploadSubmitData = this.props.uploadSubmitData;
		return uploadSubmitData.filter(data => data.id === rowId).length
			? true
			: false;
	};

	handleSubmitDocuments = e => {
		const {
			uploadedDocData,
			uploadSubmitData,
			uploadToSubmitSaveDataSave,
			setUploadDataValue
		} = this.props;
		if (!uploadSubmitData.length) {
			if (!uploadedDocData.length) {
				this.setState({
					uploadedDocumentsError: true
				});
			} else {
				this.setState({
					submitDocumentsError: true
				});
			}
		} else {
			const submitErrors = [];

			uploadSubmitData.forEach(submitRow => {
				if (!submitRow.programName.length) {
					submitErrors.push(submitRow);
				}
			});

			this.setState({ submitErrors });

			if (!submitErrors.length) {
				uploadToSubmitSaveDataSave(uploadSubmitData).then(res => {
					if (res.success) {
						let _uploadedDocData = uploadedDocData.map(o => ({ ...o }));
						const _uploadSubmitData = uploadSubmitData.map(submitRow => {
							return submitRow.id;
						});

						_uploadedDocData = _uploadedDocData.filter(
							docRow => !_uploadSubmitData.includes(docRow.id)
						);

						setUploadDataValue('uploadedDocData', _uploadedDocData);
						setUploadDataValue('uploadSubmitData', []);
						this.setState({ filesData: [] });
					}
				});
			}
		}
	};

	handleViewDocument = documentId => {
		const { viewDocument } = this.props;

		viewDocument(documentId).then(res => {
			if (res.contents) {
				this.saveByteArray(
					res.originalname,
					this.base64ToArrayBuffer(res.contents),
					res.mimetype
				);
			}
		});
	};

	saveByteArray(fileName, byte, type) {
		if (window.navigator.msSaveOrOpenBlob) {
			navigator.msSaveOrOpenBlob(new Blob([byte], { type: type }), fileName);
		} else {
			const blob = new Blob([byte], { type: type });
			const link = document.createElement('a');
			link.style = 'display: none';
			const url = window.URL.createObjectURL(blob);
			link.href = url;
			link.download = fileName;
			document.body.appendChild(link);
			link.click();
			createSetTimeoutPolyFill(function () {
				document.body.removeChild(link);
				window.URL.revokeObjectURL(url);
			}, 100);
		}

	}

	base64ToArrayBuffer(base64) {
		const binaryString = window.atob(base64);
		const binaryLen = binaryString.length;
		const bytes = new Uint8Array(binaryLen);
		for (let i = 0; i < binaryLen; i++) {
			const ascii = binaryString.charCodeAt(i);
			bytes[i] = ascii;
		}
		return bytes;
	}

	handleDeleteDocument = documentId => {
		this.setState({
			showConfirmPopup: true,
			documentId
		});
	};

	deleteConfirm = () => {
		const { documentId } = this.state;
		const { deleteDocument, setUploadDataValue } = this.props;
		if (documentId) {
			deleteDocument(documentId).then(res => {
				if (res.success) {
					let uploadedDocData = this.props.uploadedDocData.map(o => ({ ...o }));
					let uploadSubmitData = this.props.uploadSubmitData.map(o => ({
						...o
					}));

					uploadSubmitData = uploadSubmitData.filter(
						submitRow => submitRow.id !== documentId
					);

					uploadedDocData = uploadedDocData.filter(
						submitRow => submitRow.id !== documentId
					);

					setUploadDataValue('uploadedDocData', uploadedDocData);
					setUploadDataValue('uploadSubmitData', uploadSubmitData);
				}
			});
		}

		this.setState({ showConfirmPopup: false, documentId: false });
	};
	showModal = (message, key, isError = false, manageState = false, deletePopup = false) => {
		const config = {
			id: '4085',
			title: '',
			iconDetails: {
				url: isError ? (key === 'showScanningPopup') ? '/src/resources/images/icon_update_profile_info.png' : '/src/resources/images/error_icon_lg.png' : '/src/resources/images/success_icon.png',
				altText: isError ? 'error' : 'success'
			},
			guidelineInfo: {
				config: {
					id: '4089',
					align: '',
					theme: ''
				},
				content: {
					title: '',
					iconDetails: {
						url: '',
						altText: ''
					},
					guidelines: []
				}
			},
			primaryButton: (key !== 'showScanningPopup') ? {
				id: '4086',
				href: '#',
				name: 'okButton',
				text: this.props.documentUploadData.content.DocumentsToUpload.content
					.uploadDocumentPopup.okButtonText,
				target: '_self'
			} : null,
			closeLink: {
				id: '6118',
				url: '#closelink',
				title: '',
				altText: 'close',
				image_url: (key !== 'showScanningPopup') ? '/src/resources/images/modal_close.png' : ''
			},
			paragraph: message
		};
		return this.renderModal(config, key, manageState, deletePopup);
	};

	renderModal = (config, key, manageState, deletePopup) => {
		return (
			<CustomModal
				{...config}
				size="lg"
				show={manageState ? this.state[key] : this.props[key]}
				onHide={() => {
					this.handleClose(key, manageState);
				}}
				onModalButtonClick={() => {
					deletePopup
						? this.deleteConfirm()
						: this.handleClose(key, manageState);
				}}
			/>
		);
	};
	
	onSurveyCloseHandle = (isSubmitted,isSurveyPosted=false) => {
		this.setState(
			{
				showSurveyModal: false
			},
			()=> {
				if(!isSubmitted || isSurveyPosted)
					this.turnoffSurvey();
			}
		);
	};

	renderSurveyModal = modalState => {
		return (
			<Survey
				showSurveyModal={modalState}
				screenName="documentUpload"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		);
	};
	
	turnoffSurvey = () => {
		this.setState({ surveySwitchOff: false });
  	};

	setSurveyModalOn = () => {
		this.setState({showSurveyModal:true})
	}

	handleClose = (ModalName, manageState) => {
		if (manageState) {
			this.setState({ [ModalName]: false });
		} else {
			if(ModalName === "showSubmitModal"){
				this.props.setUploadDataValue(ModalName, false);
				this.state.surveySwitchOff && this.setSurveyModalOn();
			}else{
				this.props.setUploadDataValue(ModalName, false);
			}
		}
	};

	hasError = () => {
		this.props.setUploadDataValue(
			'error',
			'Sorry, There is something on page rendering. Please try refreshing the page.'
		);
	};

	backToMyDocuments = () => {
		this.props.history.push('/user/dashboard', {
			setTabFromUploadDoc: true,
			selectTabId: 'myDocuments'
		});
	};
}

const mapStateToProps = state => {
	const {
		keyDocumentUploadPageData,
		keyUploadedDocData,
		keyUploadSubmitData,
		keyShowUploadModal,
		keyShowSubmitModal,
		keyPersonData,
		keyLoading,
		keyError,
		keyApiError,
		keyApiErrorMsg,
		keyShowSaveUploadError,
		keyFileNames
	} = getUserReducerKeys().documentUploadReducer;

	const { keyUser } = getUserReducerKeys().personListReducer;

	return {
		documentUploadData: state.documentUploadReducer.documentUploadPageData[
			keyDocumentUploadPageData
		]
			? state.documentUploadReducer.documentUploadPageData[
				keyDocumentUploadPageData
			].docUploadPageData
				? state.documentUploadReducer.documentUploadPageData[
					keyDocumentUploadPageData
				].docUploadPageData
				: null
			: null,
		personData: (state.documentUploadReducer.personData[keyPersonData] && state.documentUploadReducer.personData[keyPersonData].data)
			? state.documentUploadReducer.personData[keyPersonData].data
			: [],
		uploadedDocData: state.documentUploadReducer.uploadedDocData[
			keyUploadedDocData
		]
			? state.documentUploadReducer.uploadedDocData[keyUploadedDocData]
			: [],
		uploadSubmitData: state.documentUploadReducer.uploadSubmitData[
			keyUploadSubmitData
		]
			? state.documentUploadReducer.uploadSubmitData[keyUploadSubmitData]
			: [],
		loading: state.documentUploadReducer.loading[keyLoading]
			? state.documentUploadReducer.loading[keyLoading]
			: false,
		error: state.documentUploadReducer.error
			? state.documentUploadReducer.error[keyError]
				? state.documentUploadReducer.error[keyError]
				: null
			: null,
		apiError: state.documentUploadReducer.apiError[keyApiError]
			? state.documentUploadReducer.apiError[keyApiError]
			: false,
		apiErrorMsg: state.documentUploadReducer.apiErrorMsg
			? state.documentUploadReducer.apiErrorMsg[keyApiErrorMsg]
				? state.documentUploadReducer.apiErrorMsg[keyApiErrorMsg]
				: null
			: null,
		//showUploadModal: state.documentUploadReducer.showUploadModal[keyShowUploadModal] ? state.documentUploadReducer.showUploadModal[keyShowUploadModal]	: false,
		showSubmitModal: state.documentUploadReducer.showSubmitModal[
			keyShowSubmitModal
		]
			? state.documentUploadReducer.showSubmitModal[keyShowSubmitModal]
			: false,
		showSaveUploadError: state.documentUploadReducer.showSaveUploadError
			? state.documentUploadReducer.showSaveUploadError[keyShowSaveUploadError]
				? state.documentUploadReducer.showSaveUploadError[
				keyShowSaveUploadError
				]
				: false
			: false,
		uploadFileNames: state.documentUploadReducer.fileNames
			? state.documentUploadReducer.fileNames[keyFileNames]
				? state.documentUploadReducer.fileNames[keyFileNames]
				: []
			: [],

		personList: state.personListReducer.persons[keyUser]
			? state.personListReducer.persons[keyUser]
			: [],
		trackingId: (state.documentUploadReducer.personData[keyPersonData] && state.documentUploadReducer.personData[keyPersonData].trackingId)
			? state.documentUploadReducer.personData[keyPersonData].trackingId
			: [],
	};
};

const mapDispatchToProps = dispatch =>
	bindActionCreators(
		{
			uploadDocumentScanResult,
			fetchDocumentUploadPageData,
			fetchPersonList,
			uploadToSubmitDataSave,
			viewDocument,
			deleteDocument,
			uploadToSubmitSaveDataSave,
			setUploadDataValue,
			setDashboardBannerTextData,
			uploadToSubmitSetLanguage
		},
		dispatch
	);

export default connect(
	mapStateToProps,
	mapDispatchToProps
)(DocumentUploadContainer);
