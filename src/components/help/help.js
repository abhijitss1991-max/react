import React, { Component, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import Header from "../header/header";
import Footer from "../footer/footer";
import Accordiondeatils from "./Accordionoptiondetails/Accordiondetails";
import Banner from "../banner/banner";
import Breadcrumb from "../breadcrumb/breadcrumb";
import Tile from "../Tile/tile";
import NavBar from "./helpNavbar/navbar";
import Accordianview from "./helpGlossaryAccordian/AccordionHelp";
import SearchResult from "./helpSearchResult/SearchResult";
import { fetchHelpPageData } from "../../actions/help/helpActions";
import Storage from "../../utils/storage";
import Loader from "../loader/loader";
import ErrorMessage from "../errorMessage/errorMessage";
import { ERROR_MESSAGES } from "../../resources/data/errorMessages";
//import LoggedInTiles from './LoggedInTiles/LoggedInTiles'
import "./help.less";
import Survey from "../Survey/Survey";
import createSetTimeoutPolyFill from "../../createSetTimeoutPolyFill";
import CustomModal from "../modal/customModal";

const Help = props => {
		const dispatch = useDispatch();
		const helpJsonValue = useSelector(state => state.helpReducer);

		const [Tiles, setTiles] = useState(true);
		const [Headline, setHeadline] = useState(true);
		const [breadcrumbitems, setBreadcrumbitems] = useState(null);
		const [PageId, setPageId] = useState(null);
		const [Accordianvalue, setAccordianvalue] = useState(false);
		const [showSearchResult, setShowSearchResult] = useState(false);
		const [searchResultArr, setSearchResultArr] = useState(null);
		const [prePage, setPrePage] = useState(null);
		const [searchedText, setSearchedText] = useState(null);
		const [Accordianoptiondetails, setAccordianoptiondetails] = useState(false);
		const [clickCount, setClickCount] = useState(0);
		const [showSurveyModal, setShowSurveyModal] = useState(false);
		const [surveySwitchOff, setSurveySwitchOff] = useState(true);
		const [isReloadModal, setIsReloadModal] = useState(false);
		const [isLoggedInUser, setIsLoggedInUser] = useState(Storage.getItem("token") ? true : false);
		const helpJsonData = helpJsonValue.helpPageData;
		const helpJsonDataContent = helpJsonValue.helpPageData.content;
		let init_tiles = helpJsonData.length !== 0 && helpJsonDataContent.steps[0].Tiles;
		let init_headline = helpJsonData.length !== 0 && helpJsonDataContent.steps[0].headline;
		let init_breadcrumbitems = helpJsonData.length !== 0 && [
			{ id: helpJsonData.id, Value: helpJsonData.screenName, pagename: helpJsonData.screenName }
		];
		let init_pageid = helpJsonData.length !== 0 && helpJsonDataContent.steps[0].id;
		const urlParam =
			helpJsonData.length !== 0 &&
			helpJsonDataContent.steps[0].Tiles &&
      props.location.search.split("=")[1];
    const reloadModaldata = helpJsonValue && helpJsonValue.helpPageData && helpJsonValue.helpPageData.content && helpJsonValue.helpPageData.content.reloadModal
		useEffect(() => {
			const getStoreData = async () => {
				await fetchHelpPageData(
					dispatch,
					"en" //hardcoded as help module will alaways be in english
				);
			};
			getStoreData();
			if (urlParam) {
				var properVal = urlParam.replace(/%20/g, " ");
				init_tiles.content.items.forEach(item => {
					item.VALUES.forEach(v => {
						if (v.value == properVal) {
							tileLinkClick(item, v.tileId, properVal);
						}
					});
				});
			}
		}, [urlParam, setIsLoggedInUser]);

		useEffect(() => {
			if (clickCount === 5) {
				surveySwitchOff && setShowSurveyModal(true);
				setClickCount(0);
			}
		}, [clickCount]);

		useEffect(() => {
			const timer = createSetTimeoutPolyFill(() => {
				surveySwitchOff && setShowSurveyModal(true);
			}, 1800000);
			return () => clearTimeout(timer);
		}, []);

		const onSurveyCloseHandle = (isSubmitted, isSurveyPosted) => {
			setShowSurveyModal(false);
			if (isSubmitted) {
				isSurveyPosted && turnoffSurvey();
			} else {
				turnoffSurvey();
				return false;
			}
		};

		const turnoffSurvey = () => {
			setSurveySwitchOff(false);
		};

		const renderSurveyModal = modalState => {
			return (
				<Survey
					showSurveyModal={modalState}
					screenName="help"
					showStarRating={true}
					onSurveyClose={onSurveyCloseHandle}
				/>
			);
		};

		const Headlinechange = headline => {
			setHeadline(headline);
		};

  const onAccordionoptionClick = data => {
    if (sessionValidator()) {
      setShowSearchResult(false);
      setHeadline(false);
      setTiles(false);
      setPageId(data.id);
      setAccordianvalue(false);
      setShowSearchResult(false);
      let breadCrumb = breadcrumbitems ? breadcrumbitems : init_breadcrumbitems;
      let breadcrumbvalue = {
        id: data.id,
        Value: data.name
      };
      setBreadcrumbitems([...breadCrumb, breadcrumbvalue]);
      setAccordianoptiondetails(data);
    } else {
      setIsLoggedInUser(false);
      setIsReloadModal(true);
    }
  };

		const tileLinkClick = (tileitem, tileLinkId, tileVal) => {
			if (sessionValidator()) {
				setClickCount(clickCount + 1);
				setPrePage(tileitem);
				setShowSearchResult(false);
				setTiles(false);
				setPageId(tileitem.id);
				setAccordianoptiondetails(false);
				let accordionvalues = {
					id: tileitem.id,
					pagename: tileitem.pagename,
					linkId: tileLinkId,
					tileVal: tileVal
				};
				let breadCrumb = breadcrumbitems ? breadcrumbitems : init_breadcrumbitems;
				let breadcrumbvalue = {
					id: tileitem.id,
					Value: tileitem.text,
					pagename: tileitem.pagename
				};
				setBreadcrumbitems([...breadCrumb, breadcrumbvalue]);
				setAccordianvalue(accordionvalues);
			} else {
				//window.location.reload(false);
				setIsLoggedInUser(false);
				setIsReloadModal(true);
			}
		};

		const renderReloadModal = () => {
			return (
				<CustomModal
					{...reloadModaldata}
					size="lg"
					show={isReloadModal}
					onHide={() => {
						setIsReloadModal(false);
						window.location.reload(false);
					}}
					onModalButtonClick={() => {
						setIsReloadModal(false);
						window.location.reload(false);
					}}
				/>
			);
		};

		const onTileClick = tileitem => {
			setPrePage(tileitem);
			setShowSearchResult(false);
			setTiles(false);
			setPageId(tileitem.id);
			setAccordianoptiondetails(false);
			let accordionvalues = {
				id: tileitem.id,
				pagename: tileitem.pagename
			};
			let breadCrumb = breadcrumbitems ? breadcrumbitems : init_breadcrumbitems;
			let breadcrumbvalue = {
				id: tileitem.id,
				Value: tileitem.text,
				pagename: tileitem.pagename
			};
			setBreadcrumbitems([...breadCrumb, breadcrumbvalue]);
			setAccordianvalue(accordionvalues);
		};

		const onButtonClick = item => {
			if (sessionValidator()) {
				setPrePage(item);
				setShowSearchResult(false);
				setAccordianoptiondetails(false);
				let breadcrumb = breadcrumbitems ? breadcrumbitems : init_breadcrumbitems;
				while (breadcrumb.length > 1) {
					breadcrumb.pop();
				}
				if (breadcrumb[0].id == item.id) {
					setTiles(true);
					setHeadline(init_headline);
					setPageId(item.id);
					setAccordianvalue(false);
					setBreadcrumbitems(breadcrumb);
				} else {
					setBreadcrumbitems(breadcrumb);
					onTileClick(item);
				}
			} else {
				setIsLoggedInUser(false);
				setIsReloadModal(true);
			}
		};

		/**
		 * Below block of code is for search functionality
		 * @Author: Nipjyoti
		 */
		let searchResultLocal = [];
		/**
		 * ignoreWords: this will ignore the array of words from searched text.
		 * @param {*} str: search string
		 * @param {*} arr : Array of words that needs to be ignored
		 * @returns
		 */
		const ignoreWords = (str, arr) => {
			let lowerCaeValue = arr.map(a => a.toLowerCase());
			let strArr = str.split(" ");
      if(strArr.length === 1){
        lowerCaeValue.forEach(word => {
          if (word === strArr[0]) {
            strArr.shift();
          } else if (word === strArr[strArr.length - 1]) {
            strArr.pop();
          }
        });
      }
			return strArr.join(" ");
		};

    const convertToPlainText = txt => {
      var html = txt
      var div = document.createElement(div);
      div.innerHTML = html;
      return(div.innerText.toLowerCase());
    }
		/**
		 * filterFromJSON:This function is to filter out array from JSON based on search criteris
		 * @param {*} jsonName: JSON file where search needs to be performed
		 * @param {*} searchText: text that needs to be searched
		 */
		const filterFromJSON = searchText => {
			searchText = ignoreWords(searchText.toLowerCase(), helpJsonData.config.ignoreWordsList);
			if (searchText.trim().length == 0) {
				//return false;
        return new Promise(resolve => resolve(false))
			}
			//searchText = "\\b" + searchText.trim().replace(" ", "\\b \\b") + "\\b";
			helpJsonDataContent.steps.forEach(step => {
				step.accordions &&
					step.accordions.fields.forEach(field => {
						field.subFields.forEach(subField => {
							let subFiledName = subField.name.toLowerCase();
							//For searching into details of subfields
							if (
								subFiledName
									.toLowerCase()
									.match(searchText.trim().toLowerCase()) !=
									null &&
								subField.details &&
								subField.details.length > 0
							) {
								searchResultLocal.push(subField);
							} else {
								if (subField.details && subField.details.length > 0) {
									subField.details.forEach(detail => {
										let detailName = convertToPlainText(detail.text);
										if (detail.text && detailName.toLowerCase()
												.match(searchText.trim().toLowerCase()) != null
										) {
											searchResultLocal.push(subField);
										} else {
											//For searching into table of details
											if (detail.table) {
												let tbl = detail.table;
												let tblName =
													tbl.mainHeadline &&
													convertToPlainText(tbl.mainHeadline);
												if (
													tbl.mainHeadline &&
													tblName
														.toLowerCase()
														.match(searchText.trim().toLowerCase()) != null
												) {
													searchResultLocal.push(subField);
												} else {
                          for (var i = 0; i < tbl.tablevalues.length - 1; i++) {
                            let tblVal = tbl.tablevalues[i];
                            let tblValName = tblVal.rowheader && convertToPlainText(tblVal.rowheader);
                            if (
                              tblValName.match(searchText.trim().toLowerCase()) != null
                            ) {
                              searchResultLocal.push(subField);
                              break;
                            } else if (
                              tblVal.rowvalue &&
                              convertToPlainText(tblVal.rowvalue).match(searchText.trim().toLowerCase()) != null
                            ) {
                              searchResultLocal.push(subField);
                              break;
                            }
													}
												}
											}
										}
									});
                  
								}
							}
						});
					});
			});

      return new Promise(resolve => resolve(searchResultLocal))
		};
		/**
		 * getSearchResult: function to cosolidate search result from all json files
		 * @param {*} searchText: text that needs to be searched
		 * @returns
		 */
		const getSearchResult = async searchText => {
			let searchRes = await filterFromJSON(searchText);
      if(searchRes){
        let uniqueVal = [...new Set(searchRes.map(item => item))];
        return new Promise(resolve => resolve(uniqueVal));
      }else{
        return new Promise(resolve => resolve(false));
      }
		};

		/**
		 * searchClickHandler: Function will be called on search button click
		 * @param {*} searchText: text that needs to be searched
		 */
		const searchClickHandler = async searchText => {
			if (sessionValidator()) {
        searchResultLocal = [];
				searchText = searchText.trim();
				setSearchedText(searchText);
				//setSearchText(searchText);
				if (searchText.length === 0 || !searchText) {
					return false;
				} else {
					setSearchResultArr( await getSearchResult(searchText));
					setHeadline(false);
					setTiles(false);
					setPageId(helpJsonDataContent.searchContent.id);
					setAccordianvalue(false);
					setAccordianoptiondetails(false);
					let breadcrumbvalue = {
						id: helpJsonDataContent.searchContent.id,
						Value: helpJsonDataContent.searchContent.pageName
					};
					let breadCrumb = breadcrumbitems ? breadcrumbitems : init_breadcrumbitems;
					while (breadCrumb.length > 1) {
						breadCrumb.pop();
					}
					setBreadcrumbitems([...breadCrumb, breadcrumbvalue]);
					setShowSearchResult(true);
				}
			} else {
				setIsLoggedInUser(false);
				setIsReloadModal(true);
			}
		};

		const onBreadcrumbClick = item => {
			if (sessionValidator()) {
				setShowSearchResult(false);
				let breadcrumb = breadcrumbitems ? breadcrumbitems : init_breadcrumbitems;
				let element;
				while (true) {
					element = breadcrumb.pop();
					if (element.id == item.id) {
						break;
					}
				}
				if (breadcrumb.length == 0) {
					setTiles(true);
					setPageId(item.id);
					setHeadline(init_headline);
					setAccordianvalue(false);
					setAccordianoptiondetails(false);
					setBreadcrumbitems([element]);
				} else if (item.id == helpJsonDataContent.searchContent.id) {
					searchClickHandler(searchedText);
				} else {
					setBreadcrumbitems(breadcrumb);
					item.text = item.Value;
					onTileClick(item);
				}
			} else {
				setIsLoggedInUser(false);
				setIsReloadModal(true);
			}
		};

		/**
		 * clearSearchHandler: function to call when user click on clear button in search
		 * @param {*} item previous page details where user should land once he clicks on clear button
		 */
		const clearSearchHandler = item => {
			if (sessionValidator()) {
				setAccordianoptiondetails(false);
				if (!item) {
					onButtonClick(
						helpJsonDataContent &&
							helpJsonDataContent.navbar &&
							helpJsonDataContent.navbar.content.items[0]
					);
				} else onButtonClick(item);
			} else {
				setIsLoggedInUser(false);
				setIsReloadModal(true);
			}
		};

		/**
		 * Below function is to redirect user to Glossary page on click of back 'Back to Glossary Index' in
		 * glossary details page
		 */
  const backToGlosaryClick = () => {
    if (sessionValidator()) {
      const glossaryDetail = helpJsonDataContent.navbar.content.items.filter(f => f.id == 99);
      onButtonClick(glossaryDetail[0]);
    } else {
      setIsLoggedInUser(false);
      setIsReloadModal(true);
    }
  };

		const sessionValidator = () => {
			return isLoggedInUser && Storage.getItem("token")
				? true
				: !isLoggedInUser && !Storage.getItem("token")
				? true
				: false;
		};

		return (
			<React.Fragment>
				{helpJsonValue.loading || helpJsonData.length === 0 ? (
					<Loader />
				) : (
					<React.Fragment>
						{helpJsonValue.error ? (
							<ErrorMessage
								text={
									ERROR_MESSAGES[
										Storage.getItem("defaultLangCode")
											? Storage.getItem(
													"defaultLangCode"
											  )
											: CONFIG.defaultLang
									]
								}
							/>
						) : (
							<React.Fragment>
								{helpJsonData &&
								helpJsonDataContent &&
								helpJsonDataContent.header ? (
									<Header
										{...helpJsonDataContent.header}
										disableLangChangeEffect={true}
									/>
								) : (
									""
								)}
								{helpJsonData &&
								helpJsonDataContent &&
								helpJsonDataContent.banner ? (
									<Banner
										config={
											helpJsonDataContent.banner
												.config
										}
										content={
											helpJsonDataContent.banner
												.content
										}
									/>
								) : (
									""
								)}
								<div className="innerform container-fluid">
									<div className="innerelements row no-gutters help-container">
										<div className="navbar justify-content-center col-12 help-navbar">
											{helpJsonData &&
											helpJsonDataContent &&
											helpJsonDataContent.navbar ? (
												<div className="navbarcontent d-flex flex-column flex-sm-row justify-content-end dashboard-header-link mb-3">
													<NavBar
														content={
															helpJsonDataContent
																.navbar
																.content
														}
														onButtonClick={
															onButtonClick
														}
														TileId={
															PageId
																? PageId
																: init_pageid
														}
														onSearchClick={
															searchClickHandler
														}
														prePage={
															prePage
														}
														onClearSearch={
															clearSearchHandler
														}
													/>
												</div>
											) : (
												""
											)}
										</div>
										<div className="breadcrumb col-12">
											<Breadcrumb
												Breadcrumbitems={
													breadcrumbitems
														? breadcrumbitems
														: init_breadcrumbitems
												}
												onBreadcrumbClick={
													onBreadcrumbClick
												}
											/>
										</div>
										{Accordianoptiondetails ? (
											<div className="accordianoptiondetails col-12">
												<Accordiondeatils
													content={
														Accordianoptiondetails
													}
													backToGlosaryClick={
														backToGlosaryClick
													}
												/>
											</div>
										) : (
											""
										)}
										{/* {init_headline ? (
											Headline ? (
												<div className="headline col-12">
													<h6>
														<b>
															{Headline.text
																? Headline.text
																: init_headline.text}
														</b>
													</h6>
												</div>
											) : (
												""
											)
										) : (
											""
										)}
										{init_headline ? (
											Headline ? (
												<div className="welcome_message col-12">
													<p>
														{Headline.welcome_message
															? Headline.welcome_message
															: init_headline.welcome_message}
													</p>
												</div>
											) : (
												""
											)
										) : (
											""
										)} */}

										{Tiles ? (
											<Tile
												config={
													init_tiles.config
												}
												content={
													init_tiles.content
												}
												ontileclick={
													onTileClick
												}
												tileLinkClick={
													tileLinkClick
												}
											/>
										) : (
											""
										)}
										{Accordianvalue ? (
											urlParam ? (
												<div className="accordianview col-12">
													<Accordianview
														content={
															Accordianvalue
														}
														accordionContent={
															helpJsonDataContent.steps
														}
														onheadlinechange={
															Headlinechange
														}
														onAcccordionoptionclick={
															onAccordionoptionClick
														}
														urlParam={
															urlParam
														}
													/>
												</div>
											) : (
												<div className="accordianview col-12">
													<Accordianview
														content={
															Accordianvalue
														}
														accordionContent={
															helpJsonDataContent.steps
														}
														onheadlinechange={
															Headlinechange
														}
														onAcccordionoptionclick={
															onAccordionoptionClick
														}
														urlParam={
															null
														}
													/>
												</div>
											)
										) : (
											""
										)}
										{showSearchResult ? (
											<div className="searchview col-12">
												<SearchResult
													content={
														helpJsonData &&
														helpJsonDataContent &&
														helpJsonDataContent.searchContent
													}
													// onheadlinechange={Headlinechange}
													onAcccordionoptionclick={
														onAccordionoptionClick
													}
													searchResult={
														searchResultArr
													}
													searchedText={
														searchedText
													}
												/>
											</div>
										) : (
											""
										)}
									</div>
								</div>

								{helpJsonData &&
								helpJsonDataContent &&
								helpJsonDataContent.footer ? (
									<Footer
										className="footer"
										{...helpJsonDataContent.footer}
									/>
								) : (
									""
								)}
							</React.Fragment>
						)}
					</React.Fragment>
				)}
				{showSurveyModal ? renderSurveyModal(showSurveyModal) : ""}
				{isReloadModal ? renderReloadModal() : ""}
			</React.Fragment>
		);
      };;

export default Help;
