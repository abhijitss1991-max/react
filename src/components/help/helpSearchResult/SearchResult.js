import React, { useState, useMemo } from "react";
import { useEffect } from "react";
import DataNotFound from "../../dashboardMyBenefitsComponent/dataNotFound";
import ReactHtmlParser from 'html-react-parser';

import "../../componentStyle.css";
import "./SearchResult.less";
import Pagination from "../../expandableTable/pagination";

//let counter = 0;
let pageNumber = []
const SearchResult = props => {
  //console.log(props);
  const dataEachPage = props.content.rowsPerPage;
  const [resultArr, setResultArr] = useState([])
  const [count, setCount] = useState(0);
  const [pageNumbers, setPageNumbers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);


  const currentSearchData = useMemo(() => {
		const firstPageIndex = (currentPage - 1) * dataEachPage;
		const lastPageIndex = firstPageIndex + dataEachPage;
		return props && props.searchResult && props.searchResult.slice(firstPageIndex, lastPageIndex);
  }, [currentPage,props.searchResult]);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    // if (props.searchResult.length > 0)
    //   customPaging(1, dataEachPage, true, props.searchResult);
    // else
    //   setResultArr([])
    setCurrentPage(1)
  }, [props.searchResult])
  
  const showSearchHeader = (heading) => {
    return heading.replace(props.searchedText, `<b>${props.searchedText}</b>`)
  }

  /**
   * Function Name: customPaging
   * Params: step -step clicked by user
   *         rowsPerPage - No. of rows need to display in each page
   *         grid - 
   * Functionality: function is called when pagination buttons are clicked
   * **/

  const customPaging = (step, rowsPerPage, isFLoad, grid) => {
    let pagedGrid = [];
    let pageCount;
    let pageNum = [];
    // Setting page number
    if (grid) {
      for (let i = 1; i <= Math.ceil(grid.length / rowsPerPage); i++) {
        pageNum.push({ index: i, class: '' });
      }
      //initializing page numbers.
      pageNumber = pageNum;
    } else {
      //using pageNumber when grid is not passed
      //for resetting class value
      pageNumber.forEach(p => {
        p.class = '';
      });
      pageNum = pageNumber;
    }

    if (step == 'next') { //if next is clicked in pagination
      if (count === pageNum[pageNum.length - 1].index) {
        return false
      }
      setCount(count + 1);
      pageNum[count].class = 'active'
      pageCount = (count + 1);


    } else if (step == 'pre') { //if previous button is clicked
      if (count - 1 === 0) {
        return false
      }
      setCount(count - 1)
      pageNum[count - 2].class = 'active'
      pageCount = (count - 1);

    } else { //if page buttons are cliked
      pageCount = step;
      pageNum[step - 1].class = 'active'
      setCount(step);
    }
    if (!isFLoad) {
      if (pageNum[0].class === 'active') {
        document.getElementById('next-paging').classList.add('disabled');
        document.getElementById('next-paging').tabIndex = "-1";
      } else {
        document.getElementById('next-paging').classList.remove('disabled');
        document.getElementById('next-paging').tabIndex = "0";
      }

      if (pageNum[pageNum.length - 1].class === 'active') {
        document.getElementById('pre-paging').classList.add('disabled');
        document.getElementById('pre-paging').tabIndex = "-1";
      } else {
        document.getElementById('pre-paging').classList.remove('disabled');
        document.getElementById('pre-paging').tabIndex = "0";
      }
    }
    //Below code is to take required rows to display
    const indexOfLastItem = pageCount * rowsPerPage;
    const indexOfFirstItem = indexOfLastItem - rowsPerPage;
    pagedGrid = props.searchResult.slice(indexOfFirstItem, indexOfLastItem);
    setPageNumbers(pageNum) // setting page number in pagination
    setResultArr(pagedGrid) // setting array to display    
  };
  
  return (
    <div className='help-search-container'>
      <div className="accordionSpace">
        {currentSearchData.length > 0 ?
          <>
            {currentSearchData.map(result => (
              <div key={result.id}>
                <label role="link" tabIndex="0" className='search-header' onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? props.onAcccordionoptionclick(result) : null}} onClick={() => { props.onAcccordionoptionclick(result) }}>
                  {result.name/* {showSearchHeader(result.name)} */}
                </label>
                {result.details && result.details[0].text &&
                  <p className='search-text'>{ReactHtmlParser(result.details[0].text)}</p>
                }
              </div>
            ))}
            {props.searchResult.length > dataEachPage ? 
            // <div className='custom-pagination'>
            //   <span className='next disabled' id="next-paging" tabIndex="-1" 
            //     onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? customPaging('pre', dataEachPage, false) : null}} 
            //     onClick={() => customPaging('pre', dataEachPage, false)}>{'<'}</span>
            //   {pageNumbers.map(number => {
            //     return (
            //       <span tabIndex="0" className={`page-num ${number.class}`} 
            //       onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? customPaging(number.index, dataEachPage, false) : null}}
            //       onClick={() => customPaging(number.index, dataEachPage, false)}>
            //         {number.index}
            //       </span>
            //     )
            //   })}
            //   <span tabIndex="0" className='pre' id="pre-paging" 
            //   onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? customPaging('next', dataEachPage, false) : null}}
            //   onClick={() => customPaging('next', dataEachPage, false)}>{'>'}</span>
            // </div>
            <Pagination
                className="pagination-bar"
                currentPage={currentPage}
                totalCount={props.searchResult.length}
                pageSize={dataEachPage}
                onPageChange={page =>
                  setCurrentPage(page)
                }
              />

            : '' }
          </>
          :
          <DataNotFound
            text={props.content.notFoundMsg}
            variant='info'
            style='info-section'
          />}
      </div>

    </div>
  );
};

export default SearchResult;
