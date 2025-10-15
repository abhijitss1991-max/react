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
import { fetchSendDocumentPageData, fetchPersonList, searchDocumentData, setSendDocDataValue, setDashboardBannerTextData,setSendSubmitDataValue, ResetSendDocData,ResetSendDocUploadData,sendToSubmitSetLanguage } from '../../actions/sendDcoumentToState/sendDocumentStateAction';
import getUserReducerKeys from '../../reducers/userKeys';

import {
	uploadToSubmitDataSave,
	viewDocument,
	deleteDocument,
	uploadToSubmitSaveDataSave,
	setUploadDataValue
} from '../../actions/documentUpload/documentUploadActions';

import Storage from '../../utils/storage';
import SendDocumentToStateComponent from '../../components/sendDcoumentToState/sendDocumentToStateComponent';
import CustomModal from '../../components/modal/customModal';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill'
import Survey from '../../components/Survey/Survey';
class SendDocumentContainer extends Component {
	constructor(props) {
		super(props);
		this.state = {
			tabId: "inbox",
			selectedMenu: "inbox",
			selectedSubMenu: "myDocuments",
			showVideo: false,
			docToStateJsonData: {},
			personDataState: [],
			isMobileView: false,
			personDocumentDataList: [],
			submitErrors: [],
			isRender: -1,
			showConfirmPopup: false,
			documentId: false,
			showUploadModal: false,
			showProgramSelectedModal: false,
			noRecords: null,
			submitDocumentsError: false,
			uploadDate: moment().format("MM/DD/YYYY"),
			uploadedDocumentsError: false,
			formData: {},
			isSearchDisabled: true,
			formErrors: null,
			errorCount: 0,
			showSaveUploadErrorModal: false,
			docUploadCurrentPage: 1,
			showSurveyModal: false,
			surveySwitchOff: true,
			showSubmitModal:false,
			/* cahngeOfState: false, */
			langChanged: false 
		};
	}
	//Function to clear search fileds
	clearSearchClk = () => {
		this.setState({
			formData: null,
			isSearchDisabled: true,
			formErrors: null,
			errorCount: 0,
			submitErrors: [],
			docUploadCurrentPage: 1
		});
		this.props.ResetSendDocData();
		this.props.ResetSendDocUploadData();
		this.searchDocumentData();
	};

	componentDidMount() {
		
		//this.fetchJsonData();
		const { fetchSendDocumentPageData } = this.props;

		// fetch the intial JSON
		if (Storage.getItem("defaultLangCode")) {
			/* 	fetchSendDocumentPageData(Storage.getItem('defaultLangCode')).then(() => {
					this.setState({ docToStateJsonData: JSON.parse(JSON.stringify(this.props.docToStateJsonDataState)) })
				}); */
			fetchSendDocumentPageData(Storage.getItem("defaultLangCode"));
		} else {
			/* fetchSendDocumentPageData().then(() => {
				this.setState({ docToStateJsonData: JSON.parse(JSON.stringify(this.props.docToStateJsonDataState)) })
			}); */
			fetchSendDocumentPageData();
		}

		// fetch the person list
		this.fetchPersonListData();
		this.searchDocumentData();

		this.setMobileView();
		window.scrollTo(0, 0);
		window.addEventListener("resize", () => {
			this.setMobileView();
		});
		
	}
	onSetMenuTabId = tabId => {
		if (tabId == "home") {
			this.props.history.push("/user/dashboard");
		} else {
			this.props.history.push("/user/dashboard", {
				setSubTabFromUploadDoc: true,
				selectMainTabId: tabId
			});
		}
	};
	onSetSubMenuTabId = tabId => {
		if (tabId === "myDocuments") {
			this.props.history.push("/user/dashboard", {
				setTabFromUploadDoc: true,
				selectTabId: "myDocuments"
			});
		} else {
			this.props.history.push("/user/dashboard", {
				setSubTabFromUploadDoc: true,
				selectMainTabId: tabId
			});
		}
	};

	fetchJsonData = () => {
		const { fetchSendDocumentPageData } = this.props;

		// fetch the intial JSON
		if (Storage.getItem("defaultLangCode")) {
			/* 	fetchSendDocumentPageData(Storage.getItem('defaultLangCode')).then(() => {
					this.setState({ docToStateJsonData: JSON.parse(JSON.stringify(this.props.docToStateJsonDataState)) })
				}); */
			fetchSendDocumentPageData(Storage.getItem("defaultLangCode"));
		} else {
			/* fetchSendDocumentPageData().then(() => {
				this.setState({ docToStateJsonData: JSON.parse(JSON.stringify(this.props.docToStateJsonDataState)) })
			}); */
			fetchSendDocumentPageData();
		}

		// fetch the person list
		this.fetchPersonListData();
		this.searchDocumentData();
	};

	fetchPersonListData = () => {
		this.props.fetchPersonList().then(() => {
			this.setState({ personDataState: this.props.personData });
		});
	};

	searchDocumentData = (formdata = {}) => {
		this.props.searchDocumentData(formdata).then(() => {
			if (
				formdata &&
				Object.keys(formdata).length > 0 &&
				this.props.personDocumentData.length === 0
			) {
				this.setState({ noRecords: true });
			} else {
				this.setState({ noRecords: false });
			}
			//	this.setState({ personDocumentDataList: this.props.personDocumentData });
		});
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
		return uploadSubmitData.filter(data => data.documentId === rowId).length ? true : false;
	};

	handleChangeOfUploadedDoc = (e, rowId) => {
		const targetValue = e.target.value;

		const { setSendSubmitDataValue, setSendDocDataValue } = this.props;

		const sendDocData = this.props.personDocumentData.map(o => ({ ...o }));
		let uploadSubmitData = this.props.uploadSubmitData.map(o => ({ ...o }));

		const currentAr = sendDocData.find(element => element.documentId === rowId);

		if (e.target.name === "isUploadedDocSelected") {
			if (!targetValue || targetValue === "false") {
				uploadSubmitData.push(currentAr);
			} else {
				uploadSubmitData = uploadSubmitData.filter(submitRow => submitRow.documentId !== rowId);
			}
		}

		if (e.target.name === "programName") {
			if (!uploadSubmitData.find(element => element.documentId === rowId)) {
				uploadSubmitData.push(currentAr);
			}

			sendDocData.forEach((element, key) => {
				const selectedRow = element;
				if (element.documentId === rowId) {
					selectedRow.programName = targetValue;
					sendDocData[key] = selectedRow;
				}
			});

			uploadSubmitData.forEach((element, key) => {
				const selectedRow = element;
				if (element.documentId === rowId) {
					selectedRow.programName = targetValue;
					uploadSubmitData[key] = selectedRow;
				}
			});

			setSendDocDataValue("doumentData", sendDocData);
		}
		setSendSubmitDataValue("uploadSubmitData", uploadSubmitData);
		//this.setState({ personDocumentDataList: sendDocData });
		this.setState({ isRender: rowId });
	};

	handleClickOfUploadedDoc = (e, rowId) => {
		this.setState({ isRender: rowId });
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
			const link = document.createElement("a");
			link.style = "display: none";
			const url = window.URL.createObjectURL(blob);
			link.href = url;
			link.download = fileName;
			document.body.appendChild(link);
			link.click();
			createSetTimeoutPolyFill(function() {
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

	setValue = e => {
		let targetValue = e.target.value;
		if (e.target.name === "isUploadedDocSelected") {
			if (!targetValue || targetValue === "false") {
				targetValue = true;
			} else {
				targetValue = false;
			}
		}
		this.setState({ [e.target.name]: targetValue });
	};

	setMobileView = () => {
		const innerWidth = window.innerWidth;
		if (innerWidth < 992) {
			this.setState({ isMobileView: true });
		} else {
			this.setState({ isMobileView: false });
		}
	};
	handleDTChange = (e, field) => {
		//Setting form fields
		//formData[field.name] = e;
		let formDataSet = {};
		const fields = {};
		//	fields[field.name] = moment(e).format('MM/DD/YYYY');
		fields[field.name] = moment(e).format("YYYY-MM-DD");
		formDataSet = {
			...this.state.formData,
			...fields
		};
		this.setState({ formData: formDataSet });
		this.setState({ isSearchDisabled: Object.values(formDataSet).every(x => x === null || x === "") });
		
		if (formDataSet.uploadedFromDate && formDataSet.uploadedToDate) {
			let checkDate = moment(formDataSet.uploadedToDate).isSameOrAfter(formDataSet.uploadedFromDate);

			if (!checkDate) {
				this.setState(prevState => {
					return {
						...prevState,
						formErrors: {
							...prevState.formErrors,
							["uploadedToDate"]: {
								isValid: false,
								errorMessage: field.validations[0].errorMessage
							},
							["uploadedFromDate"]: {
								isValid: false,
								errorMessage: field.validations[0].errorMessage
							}
						}
					};
				});
				//setErrorCount(1);
				this.setState({ errorCount: 1 });
				//setIsSearchDisabled(true);
				this.setState({ isSearchDisabled: true });
			} else {
				this.setState(prevState => {
					return {
						...prevState,
						formErrors: {
							...prevState.formErrors,
							["uploadedToDate"]: {
								isValid: true,
								errorMessage: ""
							},
							["uploadedFromDate"]: {
								isValid: true,
								errorMessage: ""
							}
						}
					};
				});
				/* setErrorCount(0);
				setIsSearchDisabled(false); */
				this.setState({ errorCount: 0 });
				//setIsSearchDisabled(true);
				this.setState({ isSearchDisabled: false });
			}
		}

		if (formDataSet.sentFromDate && formDataSet.sentToDate) {
			let checkDate = moment(formDataSet.sentToDate).isSameOrAfter(formDataSet.sentFromDate);
			if (!checkDate) {
				this.setState(prevState => {
					return {
						...prevState,
						formErrors: {
							...prevState.formErrors,
							["sentToDate"]: {
								isValid: false,
								errorMessage: field.validations[0].errorMessage
							},
							["sentFromDate"]: {
								isValid: false,
								errorMessage: field.validations[0].errorMessage
							}
						}
					};
				});
				this.setState({ errorCount: 1 });
				this.setState({ isSearchDisabled: true });
			} else {
				this.setState(prevState => {
					return {
						...prevState,
						formErrors: {
							...prevState.formErrors,
							["sentToDate"]: {
								isValid: true,
								errorMessage: ""
							},
							["sentFromDate"]: {
								isValid: true,
								errorMessage: ""
							}
						}
					};
				});
				this.setState({ errorCount: 0 });
				this.setState({ isSearchDisabled: false });
			}
		}
	};

	/**
	 * Function Name: handleFieldChange
	 * @param {*} e event
	 * @param {*} field field
	 * Below function is to handle input field change event
	 */
	handleFieldChange = (e, field) => {
		//this.setState({ cahngeOfState: !cahngeOfState });
		let formDataSet = {};
		const fields = {};
		let currTarget = e.currentTarget;
		let target = e.target;
		let value = "";
		/**
		 * End of maxLength checking
		 */
		fields[field.name] = target.value;
		value = target.value;
		formDataSet = {
			...this.state.formData,
			...fields
		};
		this.setState({ formData: formDataSet });

		this.setState({ isSearchDisabled: this.state.errorCount });
		//setFormData(formDataSet);
		//setIsSearchDisabled(Object.values(formDataSet).every(x => x === null || x === ''));
	};
	onShowVideo = e => {
		e.preventDefault();
		this.setState({
			showVideo: true
		});
	};

	onHideVideo = () => {
		this.setState({
			showVideo: false
		});
	};

	deleteConfirm = () => {
		const { documentId } = this.state;
		const { deleteDocument, setSendSubmitDataValue, setSendDocDataValue } = this.props;
		if (documentId) {
			deleteDocument(documentId).then(res => {
				if (res.success) {
					let uploadedDocData = this.props.personDocumentData.map(o => ({ ...o }));
					let uploadSubmitData = this.props.uploadSubmitData.map(o => ({
						...o
					}));

					uploadSubmitData = uploadSubmitData.filter(
						submitRow => submitRow.documentId !== documentId
					);

					uploadedDocData = uploadedDocData.filter(
						submitRow => submitRow.documentId !== documentId
					);

					setSendDocDataValue("doumentData", uploadedDocData);
					setSendSubmitDataValue("uploadSubmitData", uploadSubmitData);
					//this.setState({ personDocumentDataList: uploadedDocData })
				}
			});
		}

		this.setState({ showConfirmPopup: false, documentId: false });
	};

	fetchDashboardData = languageOption => {
		this.props.fetchSendDocumentPageData(languageOption.value).then(() => {
			this.setBannerTextOnLangChange(this.props);
		});
		window.location.reload();
	};

	setBannerTextOnLangChange = props => {
		const menues = this.props.docToStateJsonDataState.content.DocumentsToUpload.content.menu;
		const menu = menues.filter(item => {
			return this.state.selectedMenu === item.tabId;
		});
		props.setDashboardBannerTextData({
			headline: menu[0].bannerText,
			text: ""
		});
	};

	showModal = (message, key, isError = false, manageState = false, deletePopup = false) => {
		const config = {
			id: "4085",
			title: "",
			iconDetails: {
				url: isError
					? key === "showScanningPopup"
						? "/src/resources/images/icon_update_profile_info.png"
						: "/src/resources/images/error_icon_lg.png"
					: "/src/resources/images/success_icon.png",
				altText: isError ? "error" : "success"
			},
			guidelineInfo: {
				config: {
					id: "4089",
					align: "",
					theme: ""
				},
				content: {
					title: "",
					iconDetails: {
						url: "",
						altText: ""
					},
					guidelines: []
				}
			},
			primaryButton:
				key !== "showScanningPopup"
					? {
							id: "4086",
							href: "#",
							name: "okButton",
							text: this.props.docToStateJsonDataState.content
								.DocumentsToUpload.content.uploadDocumentPopup
								.okButtonText,
							target: "_self"
					  }
					: null,
			closeLink: {
				id: "6118",
				url: "#closelink",
				title: "",
				altText: "close",
				image_url: key !== "showScanningPopup" ? "/src/resources/images/modal_close.png" : ""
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
					deletePopup ? this.deleteConfirm() : this.handleClose(key, manageState);
				}}
			/>
		);
	};

	setPaginationCurrentPage = paginatedPage => {
		this.setState({ docUploadCurrentPage: paginatedPage });
	};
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

	onSurveyCloseHandle = (isSubmitted, isSurveyPosted = false) => {
		this.setState(
			{
				showSurveyModal: false
			},
			() => {
				if (!isSubmitted || isSurveyPosted) {
					this.turnoffSurvey();
				}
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
		this.setState({ showSurveyModal: true });
	};

	backToMyDocuments = () => {
		this.props.history.push("/user/dashboard", {
			setTabFromUploadDoc: true,
			selectTabId: "myDocuments"
		});
	};

	hasError = () => {
		this.props.setSendSubmitDataValue(
			"error",
			"Sorry, There is something on page rendering. Please try refreshing the page."
		);
	};

	handleSubmitDocuments = e => {
		const {
			uploadSubmitData,
			uploadToSubmitSaveDataSave,
			setSendSubmitDataValue,
			personDocumentData
		} = this.props;
		/* const {
			personDocumentDataList
		} = this.state; */
		if (!uploadSubmitData.length) {
			if (!personDocumentData.length) {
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
				// console.log(
				// 	"uploadSubmitData && uploadSubmitData.length",
				// 	uploadSubmitData && uploadSubmitData.length
				// );
				if (uploadSubmitData && uploadSubmitData.length > 10) {
					this.setState({ showSaveUploadErrorModal: true });
				} else {
					uploadToSubmitSaveDataSave(uploadSubmitData).then(res => {
						if (res.success) {
							let _uploadedDocData = personDocumentData.map(o => ({ ...o }));
							const _uploadSubmitData = uploadSubmitData.map(submitRow => {
								return submitRow.documentId;
							});

							_uploadedDocData = _uploadedDocData.filter(
								docRow => !_uploadSubmitData.includes(docRow.documentId)
							);

							//setUploadDataValue('uploadedDocData', _uploadedDocData);
							setSendDocDataValue("doumentData", _uploadedDocData);
							//this.setState({personDocumentDataList: _uploadedDocData})
							setSendSubmitDataValue("uploadSubmitData", []);
							this.searchDocumentData();
							this.setState({ filesData: [] });
						}
					});
				}
			}
		}
	};

	render() {
		const { loading, docToStateJsonDataState } = this.props;
		const { docToStateJsonData } = this.state;

		return (
			<React.Fragment>
				{loading ? (
					<Loader />
				) : (
					<React.Fragment>
						{
							/* error && personList.length === 0 ? (
								<ErrorMessage text={error} />
							) :  */ 
							<React.Fragment>
								{docToStateJsonDataState &&
								docToStateJsonDataState.content &&
								docToStateJsonDataState.content.header ? (
									<Header
										{...docToStateJsonDataState.content
											.header}
										onLanguageChange={
											this.fetchDashboardData
										}
									/>
								) : (
									""
								)}
								{docToStateJsonDataState &&
								docToStateJsonDataState.content &&
								docToStateJsonDataState.content.banner ? (
									<Banner
										config={
											docToStateJsonDataState.content
												.banner.config
										}
										content={
											docToStateJsonDataState.content
												.banner.content
										}
									/>
								) : (
									""
								)}

								{docToStateJsonDataState &&
								docToStateJsonDataState.content &&
								docToStateJsonDataState.content.DocumentsToUpload ? (
									<Dashboard
										tabId={this.state.tabId}
										selectedMenu={this.state.selectedMenu}
										selectedSubMenu={
											this.state.selectedSubMenu
										}
										onSetMenuTabId={this.onSetMenuTabId}
										onSetSubMenuTabId={
											this.onSetSubMenuTabId
										}
										onShowVideo={this.onShowVideo}
										onHideVideo={this.onHideVideo}
										showVideo={this.state.showVideo}
										{...docToStateJsonDataState.content
											.DocumentsToUpload}
									>
										<React.Fragment>
											<SendDocumentToStateComponent
												content={
													JSON.parse(JSON.stringify(docToStateJsonDataState.content.DocumentsToUpload.content))
												}
												config={
													docToStateJsonDataState
														.content
														.DocumentsToUpload
														.innerConfig
												}
												personData={
													this.state
														.personDataState
												}
												isMobileView={
													this.state
														.isMobileView
												}
												setValue={this.setValue}
												personDocumentDataList={
													this.props
														.personDocumentData
												}
												state={{ ...this.state }}
												/* submitErrors={
													this.state
														.submitErrors
												} */
												matchChecked={
													this
														.matchChecked
												}
												handleChangeOfUploadedDoc={
													this
														.handleChangeOfUploadedDoc
												}
												handleClickOfUploadedDoc={
													this
														.handleClickOfUploadedDoc
												}
												handleCloseOfUploadedDoc={
													this
														.handleCloseOfUploadedDoc
												}
												isRender={
													this.state
														.isRender
												}
												handleViewDocument={
													this
														.handleViewDocument
												}
												handleDeleteDocument={
													this
														.handleDeleteDocument
												}
												hasError={this.hasError}
												searchDocumentData={
													this
														.searchDocumentData
												}
												backToMyDocuments={
													this
														.backToMyDocuments
												}
												handleSubmitDocuments={
													this
														.handleSubmitDocuments
												}
												noRecords={
													this.state
														.noRecords
												}
												formData={
													this.state
														.formData
												}
												handleFieldChange={
													this
														.handleFieldChange
												}
												isSearchDisabled={
													this.state
														.isSearchDisabled
												}
												clearSearchClk={
													this
														.clearSearchClk
												}
												handleDTChange={
													this
														.handleDTChange
												}
												setDocUploadCurrentPage={
													this
														.setPaginationCurrentPage
												}
												docUploadCurrentPage={
													this.state
														.docUploadCurrentPage
												}
												//backToInbox={this.state.langChanged}
												langChanged={this.state.langChanged}
											/>
											{this.showModal(
												docToStateJsonDataState
													.content
													.DocumentsToUpload
													.content
													.deleteDocumentPopup
													? docToStateJsonDataState
															.content
															.DocumentsToUpload
															.content
															.deleteDocumentPopup
															.errorMessage
													: "",
												"showConfirmPopup",
												true,
												true,
												true
											)}

											{this.showModal(
												docToStateJsonDataState
													.content
													.DocumentsToUpload
													.content
													.showSubmitWarningPopup
													? docToStateJsonDataState
															.content
															.DocumentsToUpload
															.content
															.showSubmitWarningPopup
															.errorMessage
													: "",
												"submitDocumentsError",
												true,
												true
											)}
											{this.showModal(
												docToStateJsonDataState
													.content
													.DocumentsToUpload
													.content
													.submitDocumentPopup
													.successMessage,
												"showSubmitModal"
											)}
											{this.showModal(
												docToStateJsonDataState
													.content
													.DocumentsToUpload
													.content
													.showUploadedDocumentsWarningPopup
													? docToStateJsonDataState
															.content
															.DocumentsToUpload
															.content
															.showUploadedDocumentsWarningPopup
															.errorMessage
													: "",
												"uploadedDocumentsError",
												true,
												true
											)}
											{this.showModal(
												this.props.apiErrorMsg,
												"apiError",
												true
											)}

											{this.showModal(
												this.state
													.showSaveUploadErrorModal
													? docToStateJsonDataState
															.content
															.DocumentsToUpload
															.content
															.showVirusEffectedFilePopup
															.errorMessage
													: "",
												"showSaveUploadErrorModal",
												true,
												true
											)}
										</React.Fragment>
									</Dashboard>
								) : (
									<Loader />
								)}
								{docToStateJsonDataState &&
								docToStateJsonDataState.content &&
								docToStateJsonDataState.content.footer ? (
									<Footer
										{...docToStateJsonDataState.content
											.footer}
									/>
								) : (
									""
								)}
							</React.Fragment>
						}
					</React.Fragment>
				)}
				{this.state.showSurveyModal ? this.renderSurveyModal(this.state.showSurveyModal) : ""}
			</React.Fragment>
		);
	}
}
const mapStateToProps = state => {
	const {
		keyShowSubmitModal
	} = getUserReducerKeys().documentUploadReducer;
	return {
		docToStateJsonDataState: state.sendDocToStateReducer.sendDocPageJsonData,
		personDocumentData: state.sendDocToStateReducer.doumentData,
		personData: state.sendDocToStateReducer.personData.data,
		uploadSubmitData: state.sendDocToStateReducer.uploadedDocData ? state.sendDocToStateReducer.uploadedDocData: [],
		/* uploadSubmitData: state.documentUploadReducer.uploadSubmitData[keyUploadSubmitData]
			? state.documentUploadReducer.uploadSubmitData[keyUploadSubmitData]
			: [], */
		//showUploadModal: state.documentUploadReducer.showUploadModal[keyShowUploadModal] ? state.documentUploadReducer.showUploadModal[keyShowUploadModal]	: false,
		showSubmitModal: state.documentUploadReducer.showSubmitModal[keyShowSubmitModal]
			? state.documentUploadReducer.showSubmitModal[keyShowSubmitModal]
			: false,
		loading: state.sendDocToStateReducer.loading,
	}
}
const mapDispatchToProps = dispatch =>

	bindActionCreators(
		{
			fetchSendDocumentPageData,
			fetchPersonList,
			ResetSendDocData,
			ResetSendDocUploadData,
			searchDocumentData,
			uploadToSubmitDataSave,
			viewDocument,
			deleteDocument,
			uploadToSubmitSaveDataSave,
			setSendDocDataValue,
			setUploadDataValue,
			setSendSubmitDataValue,
			setDashboardBannerTextData,
			sendToSubmitSetLanguage
		},
		dispatch
	);
export default connect(
	mapStateToProps,
	mapDispatchToProps)(SendDocumentContainer);