import React from "react";

export default props => {

  return (
      <div className={s.style}>
          <div className="verticalLine"></div>
          <div
              style={{
                  fontWeight: "500"
              }}
          >
              {s.text}
          </div>
      </div>
  );
};
