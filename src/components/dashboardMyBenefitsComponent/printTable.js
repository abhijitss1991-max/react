/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inifinite Computer Solutions, Aug 2021.
 * Author: Rahul Shiromani
 * This Component is responsible for printing the My Benefit programs
 */

/* istanbul ignore next */
const printTable = {

    printContents(htmlData) {
    var popupWinindow = window.open('', '_blank', 'width=600,height=700,scrollbars=no,menubar=no,toolbar=no,location=no,status=no,titlebar=no');
    popupWinindow.opener = null;
    popupWinindow.document.open();
    var url = window.location.href;
    var arr = url.split("/");
    var hostName = arr[0] + "//" + arr[2]
    popupWinindow.document.write('<html><head>\
      <style type="text/css"> \
      .small {\
        height: auto;\
        padding: 5px 12px !important;\
        font-size: 10px !important;\
        margin-left: 1% !important;\
    }\
      .btn-dark {\
        text-transform: uppercase !important;\
        font-family: "Open Sans", Arial, sans-serif;\
        font-weight: 500 !important;\
        color: #fff !important;\
        background-color: #274463 !important;\
        -webkit-print-color-adjust: exact;\
        border: 2px solid #274463 !important;\
        margin: 0px 7px 0px 7px !important;\
        }\
        .btn-outline-dark {\
          text-transform: uppercase !important;\
          font-family: "Open Sans", Arial, sans-serif;\
          font-weight: 500 !important;\
          color: #274463 !important;\
          background-color: #fff !important;\
          -webkit-print-color-adjust: exact;\
          border: 2px solid #274463 !important;\
          margin: 0px 7px 0px 7px !important;\
      }\
      .button-container {\
        text-align: right !important;\
        margin: 1% 0 5% 1% !important;\
        display: flex !important;\
        justify-content: flex-end !important;\
    }\
    .card-header {\
      background-color: #00837b;\
      -webkit-print-color-adjust: exact;\
      color: #fff;\
      padding: .75rem 1.25rem;\
    margin-bottom: 0;\
    font-size: 18px;\
    border-bottom: 1px solid rgba(0,0,0,.125);\
      }\
      .card-footer { display: none;}\
      table {border-collapse: collapse;border-spacing: 0;width: 100%;}\
      thead tr {background-color: #555b5a; font-size:10px; color: #fff;-webkit-print-color-adjust: exact;}\
      th, td {text-align: left; font-size:8px; padding: 4px;}\
      tr:nth-child(even){background-color: #f2f2f2;-webkit-print-color-adjust: exact;}\
      tr th:nth-child(5) img{ display: none; }\
      tr th:nth-child(4) img{ display: none; }\
      tr th:nth-child(3) img{ display: none; }\
      .table-device-display { display: none; }\
      .no-active-data .button-container button { display: none; }\
      .footer-button button { display: none; }\
      .pagination-container { display: none; }\
      .MuiTable-root{margin:15px; width:95%}\
      .MuiButtonBase-root{display: none;}\
      .card-body {padding:15px;}\
      .plan-select-col .card .card-body { border: 1px solid #ddd; }\
      .benefit-card-wrap{border:1px solid #999;}\
      .benefit-card-wrap + .button-container button {display: none;}\
      .plan-select-col.mb-3.mb-lg-0.col-lg-4 { width: 33.33333%; padding-right: 10px; padding-left: 10px; }\
      .plan-provider-selection-wrap .mb-3.row { display: inline-flex; }\
      .tile { display: flex; }\
      .tile-inner { width: 25%; }\
      .content-outer-wrapper { display: flex; justify-content: space-around; margin-top: -1rem; align-items: center; }\
      .content-wrapper { margin-top: 1rem; }\
      .content-inner-wrapper { flex-basis: 50%; flex-grow: 1; margin: 5%; }\
      .static-content { align-content: center; }\
      tr th:nth-child(7) img{ display: none; }\
      .Nodata { display: none; }\
      .show-mobile {display: none;}\
        </style>\
      </head><body onload="window.print();window.close();"><div style="margin-bottom:70px">\
      <img src="'+ hostName + '/src/resources/images/state_logo.png"/>\
      </div>' + htmlData + '</html>');
    popupWinindow.document.close();
    }
    
};

export default printTable;