import React, { Component } from 'react';
import {
	Form,
	Container,
	Row,
	Col,
	Button,
	Card,
	Accordion
} from 'react-bootstrap';
import throttle from 'lodash.throttle';
import cloneDeep from 'lodash.clonedeep';

import { TablePropType } from '../../utils/oitCollapsingTable/propTypes';
import Search from '../../components/oitCollapsing/Search';
import Columns from '../../components/oitCollapsing/Columns';
import Rows from '../../components/oitCollapsing/Rows';
import Pagination from '../../components/oitCollapsing/Pagination';
import {
	calculateRows,
	sortColumn,
	nextPage,
	previousPage,
	goToPage,
	expandRow,
	setInputtedPage
} from '../../actions/oitCollapsing/TableActions';

import { resizeTable } from '../../actions/oitCollapsing/ResizeTableActions';
import {
	searchRows,
	clearSearch,
	toggleSearchInputIcons
} from '../../actions/oitCollapsing/SearchActions';

//import './uploadDocAccordian.less';

const ENTER_WAS_PRESSED = 13;

class UploadSendDocAccordian extends Component {
	constructor(props) {
		super(props);

		const accordiansObj = {};
		accordiansObj['accordian-0'] = true;

		const {
			columns,
			rows = [],
			rowSize = 10,
			currentPage = 1,
			column = props.columns.reduce((prev, curr) => {
				return prev.priorityLevel < curr.priorityLevel ? prev : curr;
			}).accessor,
			direction = 'ascending',
			callbacks = {},
			showSearch = false,
			showPagination = false,
			paginationEventListener = null,
			totalPages = rows.length === 0 ? 1 : Math.ceil(rows.length / rowSize),
			CustomPagination = null,
			icons = this.icons,
			id = null,
			theme = 'react-collapsible-theme',
			showSearchIcon = true,
			showClearIcon = false
		} = props;

		this.state = {
			columns: columns.map(column => {
				const sortable = column.hasOwnProperty('sortable')
					? column.sortable
					: true;
				return { ...column, isVisible: true, sortable };
			}),
			rows,
			searchString: '',
			pagination: {
				rowSize,
				currentPage,
				inputtedPage: currentPage,
				totalPages
			},
			sort: {
				column,
				direction
			},
			callbacks,
			showSearch,
			showPagination,
			paginationEventListener,
			CustomPagination,
			icons,
			id,
			theme,
			showSearchIcon,
			showClearIcon,
			accordians: accordiansObj
		};

		this.resizeTable = this.resizeTable.bind(this);
		this.sortRows = this.sortRows.bind(this);
		this.nextPage = this.nextPage.bind(this);
		this.previousPage = this.previousPage.bind(this);
		this.goToPage = this.goToPage.bind(this);
		this.expandRow = this.expandRow.bind(this);
		this.searchRows = this.searchRows.bind(this);
		this.clearSearch = this.clearSearch.bind(this);

	}


	componentWillMount() {
		window.addEventListener('resize', throttle(this.resizeTable, 150));
	}

	componentDidMount() {
		this.resizeTable();
	}

	componentDidUpdate() {

	}

	componentWillReceiveProps({ rows, columns, currentPage }) {
		this.setState(currentState => {
			let totalPages =
				rows.length === 0
					? 1
					: Math.ceil(rows.length / currentState.pagination.rowSize);
			let suggestedCurrentPage = currentPage <= totalPages ? currentPage : 1;

			//let accordiansObj = {};
			//accordiansObj[`accordian-0`] = true;

			let tempState = {
				...currentState,
				rows: rows.map(row => {
					let currentRow = currentState.rows.find(r => r.id === row.id);
					return { ...row, isOpen: currentRow ? currentRow.isOpen : false };
				}),
				columns: columns.map(column => {
					const sortable = column.hasOwnProperty('sortable')
						? column.sortable
						: true;
					return { ...column, isVisible: true, sortable };
				}),
				pagination: {
					...currentState.pagination,
					currentPage: suggestedCurrentPage,
					totalPages: totalPages
				}
				//accordians: accordiansObj
			};

			return resizeTable({ width: window.innerWidth, state: tempState });
		});
	}

	componentWillUnmount() {
		window.removeEventListener('resize', this.resizeTable);
	}

	resizeTable() {
		//console.log(`Calling resize Table width: ${window.innerWidth}`);
		this.setState(currentState => {
			return resizeTable({ width: window.innerWidth, state: currentState });
		});
	}

	sortRows({ column }) {
		this.setState(currentState => {
			return sortColumn({ column, state: currentState });
		});
	}

	nextPage() {
		this.setState(currentState => {
			const tempState = {
				...currentState,
				accordians: {}
			};

			return nextPage({ state: tempState });
		});
	}

	previousPage() {
		this.setState(currentState => {
			const tempState = {
				...currentState,
				accordians: {}
			};
			return previousPage({ state: tempState });
		});
	}

	goToPage({ newPage, charCode, target }) {
		const shouldCall = newPage !== undefined || charCode === ENTER_WAS_PRESSED;
		const pageNumber =
			newPage === undefined
				? target === undefined
					? this.state.pagination.currentPage
					: target.value
				: newPage;

		this.setState(currentState => {
			const tempState = {
				...currentState,
				accordians: {}
			};
			return goToPage({ newPage: pageNumber, state: tempState, shouldCall });
		});
	}

	expandRow({ rowIndex }) {
		this.setState(currentState => {
			return expandRow({ rowIndex, state: currentState });
		});
	}

	searchRows({ target: { value } }) {
		this.toggleSearchInputIcons(value);

		this.setState((currentState, currentProps) => {
			return searchRows({
				searchString: value,
				state: currentState,
				initialRows: cloneDeep(currentProps.rows)
			});
		});
	}

	clearSearch() {
		this.toggleSearchInputIcons();

		this.setState((currentState, currentProps) => {
			return clearSearch({
				state: currentState,
				initialRows: cloneDeep(currentProps.rows)
			});
		});
	}

	toggleSearchInputIcons(value) {
		this.setState(currentState => {
			return toggleSearchInputIcons({
				searchString: value,
				state: currentState
			});
		});
	}

	handleToggleAccordian = i => {
		const { accordians } = this.state;
		let accordiansObj;
		if (accordians) {
			accordiansObj = { ...accordians };
			for (const accordian in accordiansObj) {
				if (accordian !== `accordian-${i}`) {
					accordiansObj[accordian] = false;
				}
			}
			accordiansObj[`accordian-${i}`] = !accordiansObj[`accordian-${i}`];
		} else {
			accordiansObj = {};
			accordiansObj[`accordian-${i}`] = true;
		}

		//console.log(accordiansObj);

		//setAccordians(accordiansObj);
		this.setState({ accordians: accordiansObj });
	};

	getKeyForAccordian = (columns, accessor) => {
		const keyForAccordian = columns.filter(el => el.accessor === accessor);
		if (keyForAccordian.length > 0) {
			return keyForAccordian[0];
		}
		return null;
	};

	getLabelForAccordian = (columns, accessor) => {
		let key = this.getKeyForAccordian(columns, accessor);
		if (key && key.label) {
			return key.label;
		}

	}

	getComponentForAccordian = (row, columns, accessor, rowIndex) => {
		let key = this.getKeyForAccordian(columns, accessor);
		if (key && key.CustomComponent) {
			const { CustomComponent } = key;
			const content =
				CustomComponent === undefined ? (
					<span dangerouslySetInnerHTML={{ __html: row[accessor] }} />
				) : (
						<CustomComponent
							row={row}
							rowIndex={rowIndex}
							cellIndex={0}
							accessor={accessor}
							CustomFunction={this.state.callbacks[accessor]}
						/>
					);

			return content;
		}

	}

	icons = {
		openRow: (
			<img
				src="/src/resources/images/accordion_plus.png"
				alt="expand"
				className="mr-2"
			/>
		),
		closeRow: (
			<img
				src="/src/resources/images/accordion_minus.png"
				alt="expand"
				className="mr-2"
			/>
		)
	};

	getOpenRowIcon = (rowIndex, rowId, rowType) => rowType === 'openRow' ?
		<img
			src="/src/resources/images/accordion_plus.png"
			alt="expand"
			className="mr-2"
			onClick={() => this.handleToggleAccordian(rowIndex)}
			// data-toggle="collapse"
			// href={`#${rowId}`}
			// role="button"
			// aria-expanded="false"
			// aria-controls={`${rowId}`}
		/>
		: <img
			src="/src/resources/images/accordion_minus.png"
			alt="expand"
			className="mr-2"
			onClick={() => this.handleToggleAccordian(rowIndex)}
			// data-toggle="collapse"
			// href={`#${rowId}`}
			// role="button"
			// aria-expanded="false"
			// aria-controls={`${rowId}`}
		/>




	render() {
		const {
			columns,
			pagination: { currentPage, totalPages, inputtedPage },
			callbacks,
			showSearch,
			showPagination,
			CustomPagination,
			icons,
			id,
			theme,
			accordians
		} = this.state;
		const displayedRows = calculateRows({ state: this.state });
		const visibleColumns = Object.assign(
			[],
			columns.filter(column => column.isVisible)
		);
		const hiddenColumns = Object.assign(
			[],
			columns.filter(column => !column.isVisible)
		);

		const PaginationComponent =
			showPagination && CustomPagination ? (
				<CustomPagination
					currentPage={currentPage}
					inputtedPage={inputtedPage}
					totalPages={totalPages}
					goToPage={this.goToPage}
					nextPage={this.nextPage}
					previousPage={this.previousPage}
				/>
			) : showPagination ? (
				<Pagination
					currentPage={currentPage}
					totalPages={totalPages}
					nextPage={this.nextPage}
					previousPage={this.previousPage}
				/>
			) : null;

		const SearchComponent = showSearch && (
			<Search
				searchString={this.state.searchString}
				searchRows={this.searchRows}
				clearSearch={this.clearSearch}
				showSearchIcon={this.state.showSearchIcon}
				showClearIcon={this.state.showClearIcon}
			/>
		);
		// let defaultActiveKey = '0';
		// if (displayedRows && displayedRows.length > 0) {
		// 	let firstRow = displayedRows[0];
		// 	if (firstRow) {
		// 		defaultActiveKey = `${firstRow.id}`;
		// 	}
		// }

		// console.log(`defaultActiveKey: ${defaultActiveKey}`);

		
		return (
			<div className={theme}>
				{SearchComponent}
				{/* <table className='react-collapsible' id={id}>
					<Columns
						icons={icons}
						columns={visibleColumns}
						sortRows={this.sortRows}
						sort={this.state.sort}
					/>
					<Rows
						icons={icons}
						rows={displayedRows}
						visibleColumns={visibleColumns}
						hiddenColumns={hiddenColumns}
						expandRow={this.expandRow}
						callbacks={callbacks}
					/>
				</table> */}
				<React.Fragment>
					<div className='accordion'>
						{displayedRows.map((row, i) => {
							//console.log(`Row: ${row.id}-${i}`);

							return (

								<Card key={`${row.id}-${i}`}>
									<Card.Header
										as={Card.Header}
										eventKey={row.id}
										tabIndex={0}
										// onClick={() => this.handleToggleAccordian(i)}
										// onKeyUp={e => {
										// 	const keyCode = e.keyCode || e.which;
										// 	if (keyCode === 13) {
										// 		this.handleToggleAccordian(i);
										// 	}
										// }}
										className='px-2'

									>
										<div>
											<Row className="mb-3">
												<Col xs={2}>
													{accordians && accordians[`accordian-${i}`]
														? this.getOpenRowIcon(i, row.id, 'closeRow')
														: this.getOpenRowIcon(i, row.id, 'openRow')
													}
												</Col>
												<Col xs={10} className="pl-0">
													{this.getLabelForAccordian(columns, 'programName')}
												</Col>
											</Row>
											<Row>
												<Col
													className="pl-0"
													xs={{ span: 2}}
												>
													{this.getComponentForAccordian(row, columns, 'checkbox', i)}
												</Col>
												<Col
													className="pl-0 pr-3"
													xs={{ span: 10 }}
												>
													{this.getComponentForAccordian(row, columns, 'programName')}
												</Col>
											</Row>
										</div>

									</Card.Header>
									<div
										className={`${accordians && accordians[`accordian-${i}`] ? 'collapse show' : 'collapse'}`}
										id={row.id}
									>
										<Card.Body className='my-0'>
											{columns.map((col, key) => {
												if (col.accessor &&
													(col.accessor === 'personName' ||
														col.accessor === 'documentType' ||
														col.accessor === 'uploadDate' ||
														col.accessor === 'sentDate')
												) {
													return (
														<div className='mb-4' key={key}>
															<div className='application-header-title'>
																{col.label}
															</div>
															<div className='application-header-text'>
																{row[col.accessor]}
															</div>
														</div>
													);
												} else if (col.accessor && col.accessor === 'buttons') {
													{
														return (
															<div className='mb-4' key={key}>
																{this.getComponentForAccordian(row, columns, 'buttons')}
															</div>
														);
													}
												}
											})}
										</Card.Body>
									</div>
								</Card>
							);
						})}
					</div>
				</React.Fragment>
				{PaginationComponent}
			</div>
		);
	}
}

UploadSendDocAccordian.propTypes = TablePropType;

export default UploadSendDocAccordian;
