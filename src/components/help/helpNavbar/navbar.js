import React, { useEffect, useState } from "react";
import Button from "@material-ui/core/Button";
import InputAdornment from "@material-ui/core/InputAdornment";
import TextField from "@material-ui/core/TextField";
//import AccountCircle from '@material-ui/icons/AccountCircle';
import SearchIcon from "@material-ui/icons/Search";
import "./navbar.less";

const NavBar = props => {

  const [searchText, setSearchText] = useState('');

  /**
   * clearSearch: functionality to clear search field
   *  
   */
  const clearSearch = () => {
    if (searchText) {
      setSearchText('');
      props.onClearSearch(props.prePage);
    } else {
      return false;
    }
  }

  const renderButton = item => {
    let helpbool;
    if (props.TileId && props.TileId == 55) {
      helpbool = true;
    } else {
      helpbool = false;
    }
    if (item.text == "Help Landing page") {
      //setLandingPageItem(item)
      return (
        <Button
          variant="contained"
          className="help-button"
          // style={{
          //     backgroundColor: "#00008b"
          // }}
          color="primary"
          onClick={() => props.onButtonClick(item)}
          disabled={helpbool}
        >
          {item.text}
        </Button>
      );
    } 
    if (item.text == "Search") {
        return (
          <>
          <Button disabled={searchText.trim().length == 0 ? true : false} 
          className={searchText.trim().length == 0 ? 
          "disabled search-button help-btn btn btn-dark" : 
          "search-button help-btn btn btn-dark"} 
          onClick={() => props.onSearchClick(searchText)} 
          onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? props.onSearchClick(searchText) : null}}
          >
            {item.searchBtnText}
          </Button>
          <Button 
          className="search-button help-btn btn btn-grey" 
          onClick={clearSearch}
          onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? clearSearch : null}}
          >
            {item.clearBtnText}
          </Button>
          </>
        );
    }
    else{
      return (
        <Button
          className="nav-button"
          onClick={() => props.onButtonClick(item)}
        >
          {item.text}
        </Button>
      );

    }
  };

  const searchTextHandler = (e) => {
    setSearchText(e.target.value);
  }

  const renderSearchBar = item => {
    return (
      <div className="navsearchbar">
        <label for='input-with-icon-textfield' style={{display: 'none'}}>{item.placeholder}</label>
        <TextField
          className="navbartextfield help"
          id="input-with-icon-textfield"
          placeholder={item.placeholder}
          onChange={searchTextHandler}
          value={searchText}
          autoComplete="off"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
          inputProps={{maxLength:item.maxLength}}
        />
        {/* <div className= "search-space">
        <Button className="search-button">{item.text}</Button>
        </div> */}
      </div>
    );
  };

  return (
    <React.Fragment >
      {props.content && props.content.items
        ? props.content.items.map((item, key) => {
            return (
              <React.Fragment key={key}>
                <div className="navbaritems">
                  {item.type == "button" && renderButton(item)}
                  {item.type == "searchbar" && renderSearchBar(item)}
                </div>
              </React.Fragment>
            );
          })
        : ""}
    </React.Fragment>
  );
};

export default NavBar;
