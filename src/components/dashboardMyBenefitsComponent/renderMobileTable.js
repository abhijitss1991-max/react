import React, { useState, useMemo, useEffect } from "react";
import { Accordion, Card } from "react-bootstrap";
import { Tooltip, makeStyles } from "@material-ui/core";
import CLoseAccordion from "../../resources/images/accordion_minus.png";
import OpenAccordion from "../../resources/images/accordion_plus.png";
import Pagination from "../expandableTable/pagination";

const RenderMobileTable = ({
    rows,
    cols,
    expandIcon,
    collapseIcon,
    isToolTipEnabled,
    toolTipField,
    toolTipData,
    previewTable,
    previewTableDataLimit,
    tableStyle,
    hasPagination,
    rowLimitPerPage
}) => {
    const [accordians, setAccordians] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const defaultRowLimit = 5;
	const [rowsPerPage, setRowsPerPage] = useState(rowLimitPerPage || defaultRowLimit);
    
    const currentTableData = useMemo(() => {
        window.scrollTo(0, 0);
		const firstPageIndex = (currentPage - 1) * rowsPerPage;
		const lastPageIndex = firstPageIndex + rowsPerPage;
		return rows.slice(firstPageIndex, lastPageIndex);
    }, [currentPage]);
    
    const getKeyForAccordian = (columns, key) => {
        const keyForAccordian = columns.filter(el => el.accessor === key);
        if (keyForAccordian.length > 0 && keyForAccordian[0].label) {
            return keyForAccordian[0].label;
        }
    };

    const toggleAccordian = i => {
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

        setAccordians(accordiansObj);
    };

    const renderCard = (row,cols) => {
        return (
            cols.map((col, key) => {
                return  <div className="cell-block" key={key}>
                            <span className="cell-block-box header-title">{col.text}
                                { isToolTipEnabled &&  (toolTipField === col.field ) ?  
                                    <BootstrapTooltip toolTipField={toolTipField} title={toolTipData} placement="top" enterTouchDelay={0} >
                                        <img src="/src/resources/images/info_icon.png" alt="info" />
                                    </BootstrapTooltip>
                                : ""}
                            </span> 
                            <span className="cell-block-box row-data">{row[col.field]}</span>
                        </div>
            })  
        )    
    }
    
    return (
        tableStyle === 'card' ?
        (
            previewTable && (previewTableDataLimit < rows.length) ? (
                rows.slice(0, previewTableDataLimit).map((row, i) => {
                        return  <React.Fragment>
                                    <Card className="card-styled-table" key={i}>
                                        <Card.Body className="my-0">
                                            {renderCard(row,cols)}
                                        </Card.Body>
                                    </Card>
                                </React.Fragment>
                        })
           ) : (
                
                    hasPagination ?
                    (<React.Fragment>
                        {
                            currentTableData.map((row, index) => {
                                    return  <React.Fragment>
                                        <Card className="card-styled-table" key={index}>
                                            <Card.Body className="my-0">
                                                {renderCard(row,cols)}
                                            </Card.Body>
                                        </Card>
                                        
                                    </React.Fragment>
                            })
                        }
                        <Pagination
                            className="pagination-bar"
                            currentPage={currentPage}
                            totalCount={rows.length}
                            pageSize={rowsPerPage}
                            onPageChange={page =>
                                setCurrentPage(page)
                            }
                        /> 
                    </React.Fragment>) : (
                        rows &&
                            rows.map((row, i) => {
                            return  <React.Fragment>
                                        <Card className="card-styled-table" key={i}>
                                            <Card.Body className="my-0">
                                                {renderCard(row,cols)}
                                            </Card.Body>
                                        </Card>
                                    </React.Fragment>
                        })
                    )
            )
        )
        :
        (<Accordion defaultActiveKey="0">
            {rows &&
                rows.map((row, i) => {
                    return (
                        <Card key={`${row.messageId}-${i}`}>
                            <Accordion.Toggle
                                as={Card.Header}
                                eventKey={row.messageId}
                                tabIndex={0}
                                onClick={() => toggleAccordian(i)}
                                onKeyUp={e => {
                                    const keyCode = e.keyCode || e.which;
                                    if (keyCode === 13) {
                                        toggleAccordian(i);
                                    }
                                }}
                                className="px-2"
                            >
                                <div className="d-flex justify-content-start align-items-center">
                                    <div className="ml-2">
                                        {accordians && accordians[`accordian-${i}`] ? (
                                            <img src={collapseIcon ? collapseIcon : CLoseAccordion} alt="expand" className="mr-2" />
                                        ) : (
                                                <img src={expandIcon ? expandIcon : OpenAccordion} alt="collapse" className="mr-2" />
                                            )}
                                    </div>
                                    <div className="pl-1">
                                        <div className="application-header-title">
                                            {getKeyForAccordian(cols, "memberName")}
                                        </div>
                                        <div className="application-header-text">{row.memberName}</div>
                                    </div>
                                </div>
                            </Accordion.Toggle>
                            <Accordion.Collapse
                                eventKey={row.messageId}
                                className={`collapse ${
                                    accordians && accordians[`accordian-${i}`] ? "show" : ""
                                    }`}
                            >
                                <Card.Body className="my-0">
                                    {cols.map((col, key) => {
                                        if (
                                            col.field &&
                                            col.field !== "buttons"
                                        ) {
                                            return (
                                                <div className="mb-4" key={key}>
                                                    <div className="application-header-title">
                                                        <strong>{col.text}</strong>
                                                           { isToolTipEnabled &&  (toolTipField === col.field ) ?  
                                                                <BootstrapTooltip toolTipField={toolTipField} title={toolTipData} placement="top" enterTouchDelay={0} >
                                                                    <img src="/src/resources/images/info_icon.png" alt="info" />
                                                                </BootstrapTooltip>
                                                            : ""}
                                                    </div>
                                                    <div className="application-header-text">
                                                        {row[col.field]}
                                                    </div>
                                                </div>
                                            );
                                        }
                                    })}
                                </Card.Body>
                                </Accordion.Collapse>
                        </Card>
                    );
                })}
        </Accordion>)
    );
};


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

    return (
        <span className="ToolTipWrapper"><Tooltip arrow style={{ cursor: "pointer" }} classes={classes} {...props} /></span>
    );
}
export default RenderMobileTable;