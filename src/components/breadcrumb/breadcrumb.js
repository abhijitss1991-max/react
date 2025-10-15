import React from "react";
//import "./breadcrumb.less";

// define custom breadcrumbs for certain routes.
// breadcumbs can be components or strings.
import './breadcrumb.less';
const Breadcrumbs = props => {
  return (
    <>
      {props.Breadcrumbitems.map((item, index) => {
        return (
          <React.Fragment key={item.key}>
            {index != props.Breadcrumbitems.length - 1 ? (
              <p
                key={item.key}
                className="breadcrumbitem"
                role="link"
                tabIndex="0"
                onClick={() => props.onBreadcrumbClick(item)}
                onKeyPress={(e) => { e.key.toLocaleLowerCase() === 'enter' ? props.onBreadcrumbClick(item) : null}}
              >
                {item.Value}<span className="breadcrum-separtor">\</span>
              </p>
            ) : (
              <p
                key={item.key}
                className="breadcrumbitem last"
              >
                {item.Value}{" "}
              </p>
            )}
          </React.Fragment>
        );
      })}
    </>
  );
};

export default Breadcrumbs;
