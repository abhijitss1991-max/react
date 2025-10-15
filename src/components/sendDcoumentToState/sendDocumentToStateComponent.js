import React from 'react';
import FormDatePicker from '../materialUI/formDatePicker/formDatePicker';
import './documentSend.less';
import * as types from '../../constants/inputTypes';
import {
	Form,
	Container,
	Row,
	Col,
	Button
} from 'react-bootstrap';
import {
	Select,
	Input,
	InputBase,
	Checkbox,
	ListItemText,
	FormHelperText
} from '@material-ui/core';
import FormControl from '@material-ui/core/FormControl';
import MenuItem from '@material-ui/core/MenuItem';
import InputLabel from '@material-ui/core/InputLabel';
//import Pagination from "../expandableTable/pagination";
import Pagination from '@material-ui/lab/Pagination';

import htmlToReact from 'html-to-react';
import ReactCollapsingTable from '../../containers/oitCollapsingTable/oitCollapsingTable';
//import UploadDocAccordian from '../../containers/oitAccordian/uploadDocAccordian';
import UploadSendDocAccordian from '../../containers/oitAccordian/uploadSendDocAccordian';
import DeleteIcon from '../../resources/images/iconfinder_delete_3232.png';
class SendDocumentToStateComponent extends React.Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
		/* istanbul ignore next */
		this.columns = [
			{
				accessor: 'checkbox', position: 1, sortable: false,
				label: this.htmlToReactParser.parse('<span class="d-none">selectedId</span>'),
				CustomComponent: ({ row, accessor }) => {
					return (
						<React.Fragment>
							<label className='checkbox-label d-none' htmlFor={`selectedId-${row.documentId}`}>
								{row.documentId}
								{/* <span className="d-none">{row.documentId}</span> */}
							</label>
							<Checkbox onChange={(e) => { this.props.handleChangeOfUploadedDoc(e, row.documentId); }} inputProps={{
								name: 'isUploadedDocSelected',
								id: `selectedId-${row.documentId}`
							}} value={this.props.matchChecked(row.documentId)} checked={this.props.matchChecked(row.documentId)} ></Checkbox>
						</React.Fragment>
					);
				}
			},
			{ accessor: 'programName', label: this.props.content.UploadedDocumentsTable.table.headers[1].text, position: 2, minWidth: 150, sortable: false, CustomComponent: ({ row, accessor }) => this.renderFormDropDown(row) },
			{ accessor: 'personName', priorityLevel: 1, label: this.props.content.UploadedDocumentsTable.table.headers[2].text, position: 3, minWidth: 150, sortable: false },
			{
				accessor: 'documentType', label: this.props.content.UploadedDocumentsTable.table.headers[3].text, position: 4, minWidth: 150, sortable: false, CustomComponent: ({ row, accessor }) => {
					return (
						<React.Fragment>
							{this.props.content && this.props.content.sendDocSearchForm && this.props.content.sendDocSearchForm.primaryFields.filter(field => field.name === 'doctype')[0].options.map((option, index) => {
								if (option.value === row.documentType) {
									return <span key={index}>{option.title}</span>
								}
							})}
						</React.Fragment>
					);
				}
			},
			{ accessor: 'uploadDate', label: this.props.content.UploadedDocumentsTable.table.headers[4].text, position: 5, minWidth: 150, sortable: false },
			{ accessor: 'sentDate', label: this.props.content.UploadedDocumentsTable.table.headers[5].text, position: 6, minWidth: 150, sortable: false },
			{
				accessor: 'buttons', position: 7, minWidth: 150, sortable: false,
				label: this.htmlToReactParser.parse('<span class="d-none">buttons</span>'),
				CustomComponent: ({ row, accessor }) => {
					return (
						<React.Fragment>
							<div className="d-flex flex-column flex-lg-row px-2 btn-send-block" >
								<button onClick={() => { this.props.handleViewDocument(row.documentId); }} className="btn btn-primary upload-btn-dark view-btn-column text-uppercase  mr-3">
									{this.props.content.UploadedDocumentsTable.table.viewButton && this.props.content.UploadedDocumentsTable.table.viewButton.text}
								</button>
								<div className="mt-3 mt-lg-0 btn-send-block-inner" tabIndex='0'>
									<button onClick={() => { this.props.handleDeleteDocument(row.documentId); }} className="delete-button-one pl-0 pl-lg-1 mr-1" >
										<img src={DeleteIcon} alt="delete" />
									</button>
									<div onClick={() => { this.props.handleDeleteDocument(row.documentId); }} className="delete-button"> {this.props.content.UploadedDocumentsTable.table.deleteButton && this.props.content.UploadedDocumentsTable.table.deleteButton.text}</div>
								</div>
							</div>
						</React.Fragment>

					);
				}
			}
		];

	}

	//Below code is to get form fields from JSON
	getFormFields = (field, index) => {
		
		switch (field.fieldType && field.fieldType.toUpperCase()) {
			case types.INPUT:
				if (field.dataType === 'date') {

					return (
						<Form.Group
							key={index}
							as={Col}
							className={`input-root col-md-3 col-12 primary-fields calendar-i ${field.className ? field.className : ''}`}
						>
							<FormControl
								fullWidth
								required={field.isRequired ? true : false}
								error={this.props.state.formErrors && this.props.state.formErrors[field.name] && !this.props.state.formErrors[field.name].isValid}
							>

								<FormDatePicker
									field={field}
									fieldError={
										this.props.state.formErrors
										&& this.props.state.formErrors[field.name] && !this.props.state.formErrors[field.name].isValid
									}
									errorMessage={
										this.props.state.formErrors
										&& /* formErrors[field.name] && field.validations && field.validations[0].errorMessage */
										this.props.state.formErrors[field.name] && this.props.state.formErrors[field.name]
											.errorMessage
									}
									formData={this.props.formData && this.props.formData[field.name] ? this.props.formData[field.name] : null}
									isClearable={true}
									handleDateChange={/* istanbul ignore next */(e) => this.props.handleDTChange(e, field)}
								/>
							</FormControl>
						</Form.Group>
					);
				}
			case types.SELECT:
				return this.getSelectFormField(field, index);

			default:
				/* istanbul ignore next */
				return null;
		}
	};

	getSelectFormField = (field, index) => {

		const { personData } = this.props;
		let field_option = [], menuprop = {};
		if (field.name === 'personName' && field.fieldType === 'select') {
			personData && personData.map((person, index) => {
				field_option.push({
					"value": person,
					"title": person
				});
			});

			field.options = field_option;
			return (
				<Form.Group
					key={index}
					as={Col}
					// className={`input-root col-sm-12  col-md-6 col-lg-4 col-12 primary-fields provider-search-btn ${field.className ? field.className : ''}`}
					className={`input-root col-lg-3 col-12 primary-fields mb-3 `}
				>
					<FormControl
						fullWidth
						required={field.isRequired ? true : false}
					>
						{field.fieldLabel ? (<InputLabel htmlFor={field.name}>{field.fieldLabel}</InputLabel>) : ''}
						<Select
							value={this.props.formData && this.props.formData[field.name] ? this.props.formData[field.name] : ''}
							onChange={/* istanbul ignore next */(e) => this.props.handleFieldChange(e, field)}
							inputProps={{
								name: field.name,
								id: field.name,
							}}
							MenuProps={{
								disableScrollLock: false
							}}
						>
							{field.options
								.map((
									option,
									optionIndex
								) => {
									return (
										<MenuItem
											value={
												option.value
											}
											key={
												`${field.name}-option-${optionIndex}`
											}
										>{option.title}</MenuItem>
									);
								})}
						</Select>
					</FormControl>
				</Form.Group>
			);
		} else {
			if (field.name === 'doctype' && field.fieldType === 'select') {
				menuprop = {
					disableScrollLock: false,
					autoFocus: false,
					getContentAnchorEl: null,
					PaperProps: {
						style: {
							maxHeight: 500,
							marginLeft: '-40px'
						},
					}
				}
			} else {
				menuprop = {
					disableScrollLock: false,
					anchorOrigin: {
						vertical: "bottom",
						horizontal: "left"
					}
				}
			}
			return (
				<Form.Group
					key={index}
					as={Col}
					// className={`input-root col-sm-12  col-md-6 col-lg-4 col-12 primary-fields provider-search-btn ${field.className ? field.className : ''}`}
					className={`input-root col-lg-3 col-12 primary-fields `}
				>
					<FormControl
						fullWidth
						required={field.isRequired ? true : false}
					>
						{field.fieldLabel ? (<InputLabel htmlFor={field.name}>{field.fieldLabel}</InputLabel>) : ''}
						<Select
							value={this.props.formData && this.props.formData[field.name] ? this.props.formData[field.name] : ''}
							onChange={/* istanbul ignore next */(e) => this.props.handleFieldChange(e, field)}
							inputProps={{
								name: field.name,
								id: field.name,
							}}
							handleBlur={this.props.handleBlur}
							MenuProps={menuprop}
						>
							{field.options
								.map((
									option,
									optionIndex
								) => {
									return (
										<MenuItem
											value={
												option.value
											}
											key={
												`${field.name}-option-${optionIndex}`
											}
										>{option.title}</MenuItem>
									);
								})}
						</Select>
					</FormControl>
				</Form.Group>
			);
		}

	}

	paginationEventHandler = ({ pagination }) => {
		this.props.setDocUploadCurrentPage(pagination);
	}
	renderFormDropDown = row => {

		let error = false;
		let errorFound = false;
		let toShowHint = true;
		let inputVal = [];

		if (this.props.state.submitErrors.length) {
			errorFound = this.props.state.submitErrors.find(element => element.documentId === row.documentId);
		}
		if (errorFound) {
		/* 	error =
				this.props.content.UploadedDocumentsTable.table.fields[0].validations[0]
					.errorMessage; */

			toShowHint = false;
		}

		const menuItems =
			this.props.content.UploadedDocumentsTable.table.fields[0].options &&
			this.props.content.UploadedDocumentsTable.table.fields[0].options.map(
				(option, key) => {
					let isChecked = false;

					if (row.programName.indexOf(option.value) > -1) {
						isChecked = true;
						inputVal.push(option.title);
					}

					if (isChecked && toShowHint) {
						toShowHint = false;
					}
					return (
						<MenuItem key={key} value={option.value}>
							<Checkbox checked={isChecked} />
							<ListItemText primary={option.title} />
						</MenuItem>
					);
				}
			);



		let inputLabel = (
			<InputLabel htmlFor={row.documentId}>
				{this.props.content.UploadedDocumentsTable.table.fields[0].fieldLabel}
			</InputLabel>
		);
		if (this.props.isMobileView && !toShowHint) {
			inputLabel = null;
		}

		return (
			<React.Fragment>
				<FormControl className="form-dropdown">
					{inputLabel}
					<Select
						className="display-dropdown"
						multiple
						input={<Input id="select-multiple-checkbox" />}
						onChange={/* istanbul ignore next */e => {
							this.props.handleChangeOfUploadedDoc(e, row.documentId);
						}}
						inputProps={{
							name: 'programName',
							id: row.documentId
						}}
						MenuProps={{
							disableScrollLock: false,
							anchorOrigin: {
								vertical: 'bottom',
								horizontal: 'left'
							},
							transformOrigin: { vertical: 'top', horizontal: 'left' },
              getContentAnchorEl: null
						}}
						value={row.programName}
						//value={inputVal}
						renderValue={/* istanbul ignore next */ selected => {
							return inputVal.join(', ');
						}}
						open={this.props.isRender === row.documentId}
						onOpen={/* istanbul ignore next */e => {
							this.props.handleClickOfUploadedDoc(e, row.documentId);
						}}
						onClose={/* istanbul ignore next */e => {
							this.props.handleCloseOfUploadedDoc(e, row.documentId);
						}}
					/* onBlur={e => {
						handleCloseOfUploadedDoc(e, row.documentId);
					}} */
					>
						{menuItems}
					</Select>
				</FormControl>

				<Form.Control.Feedback type="invalid" className="d-flex">
					{errorFound ? (
						<React.Fragment>
							<span>
							{this.props.content.UploadedDocumentsTable.table.fields[0].validations[0].errorMessage}</span>
							<figure>
								<img src="/src/resources/images/error_icon.png" alt={''} />
							</figure>
						</React.Fragment>
					) : (
							''
						)}
				</Form.Control.Feedback>
			</React.Fragment>
		);
	};

	PaginationCustomComponent = (props) => {

		const { totalPages, currentPage } = props;
		return (
			<>
				<div className='d-flex justify-content-center my-5 custom-senddoc-pagination'>
					<Pagination count={totalPages} defaultPage={1} page={currentPage} onChange={(e, page) => this.props.setDocUploadCurrentPage(page)} size="small" />
				</div>
			</>
		)
	}
	renderUploadedDocDataTable = (uploadedDocData, columns) => {

		if ((this.props.isMobileView)) {
			return (
				<UploadSendDocAccordian
					rows={uploadedDocData}
					columns={columns}
					CustomPagination={this.PaginationCustomComponent}
					showPagination={uploadedDocData.length === 0 ? false : true}
					rowSize={10}
					minRows={0}
					paginationEventListener={this.paginationEventHandler}
					currentPage={this.props.docUploadCurrentPage}
				/>
			);
		}
		return (
			<ReactCollapsingTable
				rows={uploadedDocData}
				columns={columns}
				CustomPagination={this.PaginationCustomComponent}
				showPagination={uploadedDocData.length === 0 ? false : true}
				rowSize={10}
				minRows={0}
				paginationEventListener={this.paginationEventHandler}
				currentPage={this.props.docUploadCurrentPage}
			/>
		);

	}

	// Function to filterData
	filterFormData = () => {
		const { searchDocumentData } = this.props;
		searchDocumentData(this.props.formData);
	}
	
	render() {
		return (
			<>
				<Container fluid
					id={`${this.props.config && this.props.config.id}`}
					className={`send-doc-to-state-content-container pt-5
        ${this.props.config && this.props.config.theme || "theme-background-light"}`}
				>
					<div className="notificationIntro-content theme-background-light-grey">
						<Form className="doc-serach-form" noValidate>
							<Row className="added-margin">
								<div className="col-lg-12 col-md-12 col-sm-12">
									{this.props.content && this.props.content.sendDocSearchForm && this.props.content.sendDocSearchForm.headline && this.props.content.sendDocSearchForm.headline.text &&
										<div className="notificationIntro-header">
											<h4 className="notificationIntro-header-text">
												{this.props.content.sendDocSearchForm.headline.text}
											</h4>
										</div>}
								</div>
								<div className="col-lg-12 col-md-12 col-sm-12 mt-4">
									{this.props.content && this.props.content.sendDocSearchForm && this.props.content.sendDocSearchForm.primaryFields &&
										<div className="notificationIntro-paragraph">
											<Form.Row>
												{
													this.props.content.sendDocSearchForm.primaryFields.map((elem, index) => {
														if (elem.dataType === 'title') {
															return (
																<div class="col-lg-6 my-3">
																	{elem.fieldTitleValue}
																</div>);
														} else {
															
															return this.getFormFields(elem, index);
														}
													})
												}
											</Form.Row>

										</div>
									}
								</div>
								<div className="col-lg-12 col-md-12 col-sm-12 align-right">
									{this.props.content.sendDocSearchForm.primaryButton ? (
										<div className="notificationIntro-button d-flex  justify-content-end">
											{this.props.content.sendDocSearchForm.primaryButton.text ? (
												<Button
													variant="dark"
													className="inbox-document-button py-2 DocSendSearch"
													onClick={/* istanbul ignore next */() => this.filterFormData()}
													disabled={this.props.isSearchDisabled}
												>
													{this.props.content.sendDocSearchForm.primaryButton.text.toUpperCase()}
												</Button>
											) : (
													""
												)}
											{this.props.content.sendDocSearchForm.clearButton && this.props.content.sendDocSearchForm.clearButton.text ? (
												<Button
													variant="grey"
													className="inbox-document-button DocSendClear"
													onClick={/* istanbul ignore next */() =>
														this.props.clearSearchClk()
													}
												>
													{this.props.content.sendDocSearchForm.clearButton.text.toUpperCase()}
												</Button>
											) : (
													""
												)}
										</div>
									) : (
											""
										)}
								</div>
							</Row>
						</Form>
					</div>
					{this.props.personDocumentDataList && this.props.personDocumentDataList.length >= 0 ?

						<Row>
							<Col className="section-uploaddoc-header">
								{this.props.content.docUploadHeadingTwo && this.props.content.docUploadHeadingTwo.headline.text}
							</Col>
						</Row>
						:
						null
					}

					{this.props.personDocumentDataList && this.props.personDocumentDataList.length >= 0 ?
						<Row className={(this.props.personDocumentDataList.length === 0) ? 'mb-5' : ''}>
							<Col className={`send-documents send-doc-table ${this.props.content && this.props.content.UploadedDocumentsTable && this.props.content.UploadedDocumentsTable.table && this.props.content.UploadedDocumentsTable.table.classForLanguage} ${(this.props.personDocumentDataList.length === 0) ? 'table-no-data' : ''}`}>
								{this.props.personDocumentDataList && this.props.personDocumentDataList.length > 0 && this.renderUploadedDocDataTable(this.props.personDocumentDataList, this.columns)}
							</Col>
						</Row>
						:
						null

					}
					{this.props.noRecords ?
						<div className='container  fade show '>
							<Row className='mb-5 d-flex justify-content-center alert alert-info '>
								<div className='errorMessage'>
									{this.props.content && this.props.content.sendDocSearchForm && this.props.content.sendDocSearchForm.errorMessages && this.props.content.sendDocSearchForm.errorMessages.MSG020}
								</div>

							</Row> </div> : ''
					}
					<Row>
						<Col className="second-button d-flex justify-content-center">
							<Button onClick={/* istanbul ignore next */(e) => this.props.backToMyDocuments(e)} className="back-to-doc btn-outline-dark small p-3 rounded-0 DocSendButtonBack mr-3">
								{this.props.content.docFooterSection && this.props.content.docFooterSection[0].backButton && this.props.content.docFooterSection[0].backButton.text}
							</Button><Button
								onClick={/* istanbul ignore next */(e) => this.props.handleSubmitDocuments(e)}
								className="btn upload-button mobile-full upload-btn-dark p-3 rounded-0 DocSendButtonSubmit">{this.props.content.docFooterSection && this.props.content.docFooterSection[1].primaryButton && this.props.content.docFooterSection[1].primaryButton.text}</Button>
						</Col>
					</Row>

				</Container>
			</>
		)
	}
}
export default SendDocumentToStateComponent