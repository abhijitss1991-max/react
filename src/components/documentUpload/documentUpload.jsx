import React from 'react';
//import { isMobile } from 'react-device-detect';
import { makeStyles } from '@material-ui/core/styles';
import {
	Select,
	Input,
	InputBase,
	Checkbox,
	ListItemText
} from '@material-ui/core';
import FormControl from '@material-ui/core/FormControl';
import MenuItem from '@material-ui/core/MenuItem';
import InputLabel from '@material-ui/core/InputLabel';
import './documentUpload.less';
import {
	Form,
	Container,
	Row,
	Col,
	Button,
	Card,
	Accordion
} from 'react-bootstrap';
import moment from 'moment';
import DeleteIcon from '../../resources/images/iconfinder_delete_3232.png';
import MagnifyingGlassIcon from '../../resources/images/iconfinder_MagnifyingGlass_3232.png';
import htmlToReact from 'html-to-react';
import InlineLink from '../inlineLink/inlineLink';
import ReactCollapsingTable from '../../containers/oitCollapsingTable/oitCollapsingTable';
import UploadDocAccordian from '../../containers/oitAccordian/uploadDocAccordian';
import Pagination from '../oitCollapsing/Pagination';

class DocumentUpload extends React.Component {

	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
		this.docUploadCurrentPage = 1;
		this.columns = [
			{
				accessor: 'checkbox', priorityLevel: 1, position: 1, minWidth: 20, sortable: false,
				label: this.htmlToReactParser.parse('<p class="d-none">.</p>'),
				CustomComponent: ({ row, accessor }) => {
					return (
						<React.Fragment>
							<label htmlFor={`selectedId-${row.id}`}>
								<span className="d-none">{row.id}</span>
							</label>
							<Checkbox onChange={(e) => { this.props.handleChangeOfUploadedDoc(e, row.id); }} inputProps={{
								name: 'isUploadedDocSelected',
								id: `selectedId-${row.id}`
							}} value={this.props.matchChecked(row.id)} checked={this.props.matchChecked(row.id)} ></Checkbox>
						</React.Fragment>
					);
				}
			},
			{
				accessor: 'programName', label: this.props.content.UploadedDocumentsTable.table.headers[1].text, position: 2, minWidth: 150, sortable: false, CustomComponent: ({ row, accessor }) => this.renderFormDropDown(row)
			},
			{ accessor: 'personName', label: this.props.content.UploadedDocumentsTable.table.headers[2].text, position: 3, minWidth: 150, sortable: false },
			{ accessor: 'docType', label: this.props.content.UploadedDocumentsTable.table.headers[3].text, position: 4, minWidth: 150, sortable: false },
			{ accessor: 'uploadDate', label: this.props.content.UploadedDocumentsTable.table.headers[4].text, position: 5, minWidth: 150, sortable: false },
			{
				accessor: 'buttons', position: 6, minWidth: 150, sortable: false,
				label: this.htmlToReactParser.parse('<span class="d-none">buttons</span>'),
				CustomComponent: ({ row, accessor }) => {
					return (
						<React.Fragment>
							<div className="d-flex flex-column flex-lg-row">
								<button onClick={() => { this.props.handleViewDocument(row.id); }} className="btn btn-primary upload-btn-dark view-btn-column">
									{this.props.content.UploadedDocumentsTable.table.viewButton && this.props.content.UploadedDocumentsTable.table.viewButton.text}
								</button>
								<div className="mt-3 mt-lg-0">
									<button onClick={() => { this.props.handleDeleteDocument(row.id); }} className="delete-button-one pl-0 pl-lg-1" >
										<img src={DeleteIcon} alt="delete" />
									</button>
									<div onClick={() => { this.props.handleDeleteDocument(row.id); }} className="delete-button"> {this.props.content.UploadedDocumentsTable.table.deleteButton && this.props.content.UploadedDocumentsTable.table.deleteButton.text}</div>
								</div>
							</div>
						</React.Fragment>

					);
				}
			}
		];


	}

	onClickFile = (e) => {
		e.target.value = '';
	}

	triggerClick = (e) => {
		if (e && e.key) {
			const keyCode = e.keyCode || e.which;

			if (keyCode === null || keyCode === 13) {
				this.fileField.click();
			}
		} else {
			this.fileField.click();
		}
	}

	getDocTypeByLang = (docType) => {

		// eslint-disable-next-line max-len
		const options = (this.props.content.DocumentsToUploadTable && this.props.content.DocumentsToUploadTable.table.fields[2].options) ? this.props.content.DocumentsToUploadTable.table.fields[2].options : [];

		let docTypeLang = [];

		if (options && options.length) {
			docTypeLang = options.filter((option) => {
				return docType === option.value;
			});
		}

		if (docTypeLang && docTypeLang.length > 0) {
			return docTypeLang[0].title;
		} else {
			return '';
		}
	}

	documentOffsetTop = (element) => {
		return element.offsetTop +
		  (element.offsetParent ? this.documentOffsetTop(element.offsetParent) : 0);
	};

	paginationEventHandler = ({ pagination }) => {
		let top =  0;
		let checkId = document.getElementById("scrollToTable");
		if(checkId){
			top = this.documentOffsetTop(document.getElementById("scrollToTable")) - (window.innerHeight / 5);
		} 
		window.scrollTo(0, top)
		this.docUploadCurrentPage = pagination.currentPage;
	}

	renderFormDropDown = row => {
		const {
			fileName,
			personName,
			docType,
			filesData,
			submitErrors,
			uploadingLoader
		} = this.props.state;
		const {
			content,
			personData,
			deleteUploadedFile,
			setValue,
			setFileMeta,
			handleAddMoreButton,
			handleUploadToSubmit,
			handleChangeOfUploadedDoc,
			matchChecked,
			uploadedDocData,
			uploadSubmitData,
			handleSubmitDocuments,
			handleViewDocument,
			handleDeleteDocument,
			backToMyDocuments,
			handleClickOfUploadedDoc,
			isRender,
			handleCloseOfUploadedDoc
		} = this.props;

		let error = false;
		let errorFound = false;
		let toShowHint = true;
		let inputVal = [];

		if (submitErrors.length) {
			errorFound = submitErrors.find(element => element.id === row.id);
		}
		if (errorFound) {
			error =
				content.UploadedDocumentsTable.table.fields[0].validations[0]
					.errorMessage;

			toShowHint = false;
		}

		const menuItems =
			content.UploadedDocumentsTable.table.fields[0].options &&
			content.UploadedDocumentsTable.table.fields[0].options.map(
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
			<InputLabel htmlFor={row.id}>
				{content.UploadedDocumentsTable.table.fields[0].fieldLabel}
			</InputLabel>
		);
		if (this.props.isMobileView && !toShowHint) {
			inputLabel = null;
		}

		//console.log(`To show hint: ${toShowHint}`);

		return (
			<React.Fragment>
				<FormControl className="form-dropdown">
					{inputLabel}
					<Select
						className="display-dropdown"
						multiple
						input={<Input id="select-multiple-checkbox" />}
						
						onChange={e => {
							handleChangeOfUploadedDoc(e, row.id);
						}}
						inputProps={{
							name: 'programName',
							id: row.id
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
						//renderValue={selected => selected.join(', ')}
						renderValue={selected => {
							return inputVal.join(', ');
						}}
						open={isRender === row.id}
						onOpen={e => {
							handleClickOfUploadedDoc(e, row.id);
						}}
						onClose={e => {
							handleCloseOfUploadedDoc(e, row.id);
						}}
					>
						{menuItems}
					</Select>
				</FormControl>

				<Form.Control.Feedback type="invalid" className="d-flex">
					{error ? (
						<React.Fragment>
							<span>{error}</span>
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

	renderUploadedDocDataTable = (uploadedDocData, columns) => {
		if ((this.props.isMobileView)) {
			return (
				<UploadDocAccordian
					rows={uploadedDocData}
					columns={columns}
					showPagination={(uploadedDocData.length === 0) ? false : true}
					rowSize={10}
					minRows={0}
					paginationEventListener={this.paginationEventHandler}
					currentPage={this.docUploadCurrentPage}

				/>
			);
		}
		return (
			<ReactCollapsingTable
				rows={uploadedDocData}
				columns={columns}
				showPagination={uploadedDocData.length === 0 ? false : true}
				rowSize={10}
				minRows={0}
				paginationEventListener={this.paginationEventHandler}
				currentPage={this.docUploadCurrentPage}
			/>
		);

	}

	render() {

		const { fileName, personName, docType, filesData, submitErrors, uploadingLoader } = this.props.state;
		const { content, personData, deleteUploadedFile, setValue, setFileMeta, handleAddMoreButton, handleUploadToSubmit, handleChangeOfUploadedDoc, matchChecked, uploadedDocData, uploadSubmitData, handleSubmitDocuments, handleViewDocument, handleDeleteDocument, backToMyDocuments, handleClickOfUploadedDoc, isRender, handleCloseOfUploadedDoc, personList } = this.props;

		
		return <Container>
			<Row>
				<Col ></Col>
			</Row>
			<Row>
				<Col className="section-ph-text">
					{content.pHSection.headline.text &&
						<InlineLink
							text={content.pHSection.headline.text}
							links={content.pHSection.headline.links}
						/>
					}
				</Col>
			</Row>
			<Row>
				<Col className="section-docupload-header">{content.docUploadHeadingOne.headline.text ? content.docUploadHeadingOne.headline.text : ''}</Col>
			</Row>
			<Row>
				{content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.headers && content.DocumentsToUploadTable.table.headers.map((header, key) => {
					if (header.text) {
						return <Col lg={3} md={3} sm={0} className="section-ph-info" key={key}>{header.text}</Col>;
					}
				})}
			</Row>

			{filesData.length > 0 && filesData.map((fileData, key) => {
				return <Row className="add-row-section" key={key}>
					<Col lg={9} md={9} sm={12}>
						<Row>
							<Col lg={4} md={4} sm={12} className={key===0 ? 'first-row-bg-grey':''} >
								<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[0].text}</Col>
								<Col className="column-text">
									{fileData.fileName}
								</Col>
							</Col>

							<Col lg={4} md={4} sm={12}>
								<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[1].text}</Col>
								<Col className="column-text">
									{fileData.personName}
								</Col>
							</Col>
							<Col lg={4} md={4} sm={12}>
								<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[2].text}</Col>
								<Col className="column-text">
									{this.getDocTypeByLang(fileData.docType)}
								</Col>
							</Col>
						</Row>
					</Col>
					<Col lg={3} md={3} sm={12}>
						<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[3].text}</Col>
						<Row className="d-flex">
							<div className="column-text date pl-3 pr-2">
								{moment().format('MM/DD/YYYY')}
							</div>
							<div className="mt-2 delete-pad">
								<button className="delete-button-one" onClick={() => deleteUploadedFile(key)}>
									<img src={DeleteIcon} alt="delete" height="22" width="22" />
								</button>
								<div className="delete-button" onClick={() => deleteUploadedFile(key)} >{content.DocumentsToUploadTable.table.deleteButton.text ? content.DocumentsToUploadTable.table.deleteButton.text : 'Delete'}</div>
							</div>
						</Row>
					</Col>
				</Row>;
			})}

			{filesData && filesData.length < 10 &&

				<Row className="add-row-section">
					<Col lg={9} md={9} sm={12}>
						<Row>
							<Col lg={4} md={4} sm={12} className="">
								<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[0].text}</Col>
								<Col className="add-file">
									<label className="file-label" htmlFor="file" tabIndex={0} onKeyUp={this.triggerClick}>
										<div className="browse-mini-section">
											<img src={MagnifyingGlassIcon} alt='Magnifying Glass' />
										</div>
										<div className="file-text">
											<form method="post" encType="multipart/form-data">
												<input name="fileName" id="file" type="file" style={{ display: 'none' }}
													onChange={(e) => { setFileMeta(e); }}
													 onClick = {(e) => {this.onClickFile(e)}} 
													ref={(fileField) => this.fileField = fileField} />
												<label htmlFor="file-label" onClick={this.triggerClick}>{fileName ? fileName : content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[0].placeHolder ? content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[0].placeHolder : 'Browse Documents'}
												</label>
											</form>
										</div>
									</label>
								</Col>
							</Col>

							<Col lg={4} md={4} sm={12} className="dropdown-section">
								<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[1].text}</Col>
								<FormControl className="form-dropdown">
									<InputLabel htmlFor="person-id" >{content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[1].fieldLabel ? content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[1].fieldLabel : 'Person Name'}</InputLabel>
									<Select name="personName" value={personName}
										onChange={(e) => { setValue(e); }}
										inputProps={{
											id: 'person-id'
										}}
										MenuProps={{
											disableScrollLock: false
										  }}
									>
										{
											personData.length && personData.map((person, key) => {
												return <MenuItem value={person} key={key}>{person}</MenuItem>;
											})
										}

										{
											personData.length === 0 && personList && personList.length > 0 && personList.map((person, key) => {
												return <MenuItem value={person} key={key}>{person}</MenuItem>;
											})
										}

									</Select>
								</FormControl>
							</Col>
							<Col lg={4} md={4} sm={12} className="dropdown-section">
								<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[2].text}</Col>
								<FormControl className="form-dropdown">
									<InputLabel htmlFor="doc-id" >{content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[2].fieldLabel ? content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[2].fieldLabel : 'Document Type'}</InputLabel>
									<Select name="docType" value={docType}
										onChange={(e) => { setValue(e); }}
										inputProps={{
											id: 'doc-id'
										}}
										MenuProps={{
											disableScrollLock: false
										  }}
									>
										{content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[2].options && content.DocumentsToUploadTable.table.fields[2].options.map((option, key) => {
											//if (option.value) {
											return <MenuItem disabled={!option.value ? true : false} value={option.value} key={key}>{option.title}</MenuItem>;
											//}
										})
										}
									</Select>
								</FormControl>
							</Col>
						</Row>
					</Col>
					<Col lg={3} md={3} sm={12}>
						<Col className="mobile-label">{content.DocumentsToUploadTable.table.headers[3].text}</Col>
						<Row>
							<div className="mobile-hide">

							</div>
							<Col className="mobile-margin">
								<Button className="add-more-button upload-btn-dark" disabled={(fileName != '' && personName != '' && docType != '') ? false : true} onClick={(e) => { handleAddMoreButton(e); }}>{content.DocumentsToUploadTable && content.DocumentsToUploadTable.table.fields[3].secondaryButton.text ? content.DocumentsToUploadTable.table.fields[3].secondaryButton.text : 'Add More'}</Button>
							</Col>
						</Row>
					</Col>
				</Row>

			}

			<Row>
				<Col className="uploadtosubmit-button">
					<Button className="upload-button mobile-full upload-btn-dark"
						onClick={(e) => handleUploadToSubmit(e)}
						disabled={filesData.length ? false : true}>{content.primaryButton && content.primaryButton[0].text ? content.primaryButton[0].text :
							'UPLOAD TO SUBMIT'}</Button>
				</Col>
			</Row>


			{uploadedDocData && uploadedDocData.length >= 0 ?

				<Row>
					<Col className="section-uploaddoc-header">{content.docUploadHeadingTwo && content.docUploadHeadingTwo.headline.text ? content.docUploadHeadingTwo.headline.text :
						'Uploaded Documents'}</Col>
				</Row>
				:
				null
			}

			{uploadedDocData && uploadedDocData.length >= 0 ?

				<Row className={(uploadedDocData.length === 0) ? 'mb-5' : ''} id = "scrollToTable">
					<Col className={`display-documents ${(uploadedDocData.length === 0) ? 'table-no-data' : ''}`}>
						{this.renderUploadedDocDataTable(uploadedDocData, this.columns)}
					</Col>
				</Row>

				:
				null

			}

			{uploadedDocData && uploadedDocData.length >= 0 ?
				<Row>
					<Col className="second-button">
						<div className="table-two-button">
							<Button onClick={(e) => backToMyDocuments(e)} className="upload-button-change mobile-full btn-outline-dark p-3 rounded-0">
								{content.docFooterSection && content.docFooterSection[0].backButton.text ? content.docFooterSection[0].backButton.text :
									'BACK TO MY DOCUMENTS'}
							</Button>
						</div>
						<div className="table-two-button"><Button
							onClick={(e) => handleSubmitDocuments(e)}
							className="upload-button mobile-full upload-btn-dark p-3 rounded-0">{content.docFooterSection && content.docFooterSection[1].primaryButton.text ? content.docFooterSection[1].primaryButton.text :
								'SUBMIT DOCUMENTS'}</Button></div>
					</Col>
				</Row>
				:
				null
			}

		</Container>;

	}

}

export default DocumentUpload;
