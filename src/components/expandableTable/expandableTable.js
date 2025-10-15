/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inifinite Computer Solutions, Aug 2021.
 * Author: Sunny Bhattacharjee
 * This Component is responsible for rendering an Expandable Table table
 * It utilises the Table component of Material UI
 * and as component is excepts props
 * cols: []
 * rows: []
 * isExpandable:bollean
 * expandableRowData : []
 */
import React, { Component, useState, useMemo , useEffect } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Box from "@material-ui/core/Box";
import Collapse from "@material-ui/core/Collapse";
import IconButton from "@material-ui/core/IconButton";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import TableFooter from "@material-ui/core/TableFooter";
import Paper from "@material-ui/core/Paper";
import AddCircleOutlineIcon from "@material-ui/icons/AddCircleOutline";
import RemoveCircleOutlineIcon from "@material-ui/icons/RemoveCircleOutline";
//import "./expendapleTable.css";
import "./expendapleTable.less";
import { Tooltip } from "@material-ui/core";
import Pagination from "./pagination";
import {stringToDate} from '../dashboardMyBenefitsComponent/myBenefitUtil'

const ExpandableTable = props => {
	const defaultRowLimit = 5;
	const [rowsPerPage, setRowsPerPage] = useState(props.rowLimitPerPage || defaultRowLimit);
	const [previewTable, setPreviewTable] = useState(false);
	const [previewTableDataLimit, setPreviewTableDataLimit] = useState(null);
	const [page, setPage] = useState(0);
	const [currentPage, setCurrentPage] = useState(1);

	const currentTableData = useMemo(() => {
		const firstPageIndex = (currentPage - 1) * rowsPerPage;
		const lastPageIndex = firstPageIndex + rowsPerPage;
		return props.rows.slice(firstPageIndex, lastPageIndex);
	}, [currentPage]);

  useEffect(() => {
    setPreviewTable(props.previewTable)
    setPreviewTableDataLimit(props.previewTableDataLimit)
  }, [previewTable,previewTableDataLimit]);


	return (
		<TableContainer component={Paper} className="cp-expandable-table">
			<Table aria-label="collapsible table">
				<TableHead>
					<TableRow>
						{props && props.isExpandable && (
							<TableCell className="expandableIcon" aria-label="No Value">
								<span className="Nodata">No Value</span>
							</TableCell>
						)}
						{props &&
							props.cols &&
							props.cols.map((col, index) => {
								return props.isToolTipEnabled &&
									props.toolTipField === col.field ? (
									<TableCell align="right" key={index}>
										{col.text}{" "}
										<BootstrapTooltip
											title={props.toolTipData}
											placement="top"
											enterTouchDelay={0}
										>
											<img
												src="/src/resources/images/info_icon.png"
												alt="info"
											/>
										</BootstrapTooltip>
									</TableCell>
								) : (
									<TableCell align="right" key={index}>
										{col.text}
									</TableCell>
								);
							})}
					</TableRow>
				</TableHead>
				<TableBody className="theme-background-light-grey">
					{props.hasPagination
						? currentTableData.map((row, index) => (
								<Row
									key={index}
									row={row}
									fieldRef={props.cols}
									isExpandable={props.isExpandable}
									expandableRowData={props.expandableRowData}
									forAttachments={props.forAttachments}
									isRowClickable={props.isRowClickable}
									handleClick={props.handleClick}
									isNewText={props.isNewText}
                  impTagIcon={props.impTagIcon}
								/>
						  ))
						: (previewTable && previewTableDataLimit < props.rows.length)
						? props.rows
								.slice(0, previewTableDataLimit)
								.map((row, index) => (
									<Row
										key={index}
										row={row}
										fieldRef={props.cols}
										isExpandable={props.isExpandable}
										expandableRowData={
											props.expandableRowData
										}
									/>
								))
						: props.rows.map((row, index) => (
								<Row
									key={index}
									row={row}
									fieldRef={props.cols}
									isExpandable={props.isExpandable}
									expandableRowData={props.expandableRowData}
									forAttachments={props.forAttachments}
									isRowClickable={props.isRowClickable}
									handleClick={props.handleClick}
									isNewText={props.isNewText}
								/>
						  ))}
				</TableBody>

				{props.hasPagination ? (
					<TableFooter>
						<TableRow>
							<TableCell colSpan={props.cols.length}>
								<div className="table-footer">
									<Pagination
										className="pagination-bar"
										currentPage={currentPage}
										totalCount={props.rows.length}
										pageSize={rowsPerPage}
										onPageChange={page =>
											setCurrentPage(page)
										}
									/>
								</div>
							</TableCell>
						</TableRow>
					</TableFooter>
				) : null}
			</Table>
		</TableContainer>
	);
};

export default ExpandableTable;

const useRowStyles = makeStyles({
	root: {
		"& > *": {
			// borderBottom: "unset"
		}
	}
});

// This methods takes the row data and creates TD
const renderTableCell = (row, mapKey) => {
	return (
		mapKey &&
		mapKey.map((key, index) => (
			<TableCell align="center" key={key.field} id={key.field + index}>
				{row[key.field]}
			</TableCell>
		))
	);
};

const handleRowClick = (prop, msgId, rcvDate) => {
  prop(msgId, rcvDate);
}

//Convert date formatto mm/dd/yyyy
const convetToDate = dateString => {
	let dateObject = stringToDate(dateString);
	return dateObject.formattedDate;
};

/**
 * Function Name: notificationCustomCell
 * Below function is to modify cells of notification table
 * @param {*} field row key name
 * @param {*} fieldVal row key value
 * @param {*} attachment attachment details
 * @param {*} newText New text from JSON
 * @param {*} newMsgInd New msg indicator
 * @param {*} impInd Important indicator
 * @param {*} impTagIcon important tag icon
 * @returns 
 */
const notificationCustomCell = (field, fieldVal, attachment, newText, newMsgInd, impInd, impTagIcon) => {
    switch(field){

      case "attachmentInd":
        if(fieldVal === 'Y'){
          return (<span className='attachmentIcon '>
                <img src={attachment.icon} alt={attachment.attachmentText} /> &nbsp;
                {attachment.attachmentText}</span>);
        }else{
          return <span className='attachmentIcon '>{attachment.attachmentText}</span>;
        }
        
      case "receivedDate":
        return convetToDate(fieldVal);

      case "sender":
        var icon = impTagIcon ? impTagIcon : '/src/resources/images/imp-tag.png'
        if((newMsgInd && newMsgInd === 'Y') && (impInd && impInd === 'Y')){
          return(<>{fieldVal} <span className='attachmentIcon '><img src={icon} alt='imp-tag'/></span> <span className='new-msg'>{newText}</span></>);
        }else if(newMsgInd && newMsgInd === 'Y'){
          return(<>{fieldVal} <span className='new-msg'>{newText}</span></>);
        }else if(impInd && impInd === 'Y'){
          return(<>{fieldVal} <span className='attachmentIcon '><img src={icon} alt='imp-tag'/></span></>)
        }else{
          return fieldVal
        }

      default:
        return fieldVal
    }
}

//This methods takes the row data and creates TD for dashboard notification grid
const renderNotificationTableCell = (row, mapKey, forAttachments, isRowClickable, handleClick, isNewText, impTagIcon) => {
  return (
    mapKey &&
    mapKey.map(key => (
      <TableCell align="center" tabIndex="0" 
        key={key.field} 
        onClick={() => handleRowClick(handleClick, row['messageId'], row['receivedDate'])}
		onKeyPress={(e) => {if(e.key === 'Enter'){handleRowClick(handleClick, row['messageId'], row['receivedDate'])}}}> 
          <div className={row['readInd'] === 'N' ? 'strongText':''}>
            {notificationCustomCell(key.field, row[key.field], forAttachments[0], 
              isNewText, row['newMessageInd'], row['importantTag'], impTagIcon)}
          </div>
      </TableCell>
    ))
  );
};

function Row(props) {
	//attacmentIcon , hasAttachment & isRowClickable are added for dashboard notification list grid
	const {
		row,
		fieldRef,
		isExpandable,
		expandableRowData,
		forAttachments,
		isRowClickable,
		handleClick,
		isNewText,
    	impTagIcon
	} = props;
	const [open, setOpen] = React.useState(false);
	const classes = useRowStyles();
	return (
		<React.Fragment>
			<TableRow className={classes.root}>
				{isExpandable && (
					<TableCell component="th" scope="row" aria-label="No Value">
						<span className="Nodata">No Value</span>
						<IconButton
							aria-label="expand row"
							size="small"
							onClick={() => setOpen(!open)}
						>
							{open ? <RemoveCircleOutlineIcon /> : <AddCircleOutlineIcon />}
						</IconButton>
					</TableCell>
				)}
				{forAttachments && forAttachments[0].hasAttachment
					? renderNotificationTableCell(
							row,
							fieldRef,
							forAttachments,
							isRowClickable,
							handleClick,
							isNewText,
              				impTagIcon
					  )
					: renderTableCell(row, fieldRef)}
			</TableRow>
			{isExpandable && Object.keys(expandableRowData).length && (
				<TableRow>
					<TableCell colSpan={8} className="expandable-subTable-tableData">
						<Collapse
							in={open}
							className="expandable-subTable"
							timeout="auto"
							unmountOnExit
						>
							<Box margin={1}>
								<Table size="small" aria-label="subtable">
									<TableHead>
										<TableRow>
											{expandableRowData.map(
												(expRow, index) => (
													<TableCell
														key={
															index
														}
													>
														{
															expRow.text
														}
													</TableCell>
												)
											)}
										</TableRow>
									</TableHead>
									<TableBody className="theme-background-light-grey">
										{renderTableCell(
											row,
											expandableRowData
										)}
									</TableBody>
								</Table>
							</Box>
						</Collapse>
					</TableCell>
				</TableRow>
			)}
		</React.Fragment>
	);
}

//Changes for tooltip styling
const useStylesBootstrap = makeStyles(theme => ({
	arrow: {
		color: theme.palette.common.white,
		"&::before": {
			border: "1px solid rgba(0,0,0,.2)",
			backgroundColor: "#fff",
			boxSizing: "border-box"
		}
	},
	tooltip: {
		backgroundColor: theme.palette.common.white,
		color: "rgba(0, 0, 0, 0.87)",
		fontSize: 14,
		border: "1px solid rgba(0,0,0,.2)",
		padding: "10px"
	}
}));

function BootstrapTooltip(props) {
	const classes = useStylesBootstrap();

	return <Tooltip arrow style={{ cursor: "pointer" }} classes={classes} {...props} />;
}
