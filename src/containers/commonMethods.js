import Storage from '../utils/storage';
import { appSummaryAPIService } from '../actions/appSummary/appSummaryService';

export const onSetMenuTabIdExt = (tabId, extProp) => {
    return new Promise((resolve, reject) => {
        if (tabId == 'home') {
        extProp.history.push('/user/dashboard');
        } else if (tabId == 'myBenefits') {
            extProp.history.push({pathname: "/user/my-benefits",
            state : {
                menuItem : "myBenefits"
            }
            });
        }  else if (tabId == 'inbox') {
            extProp.history.push({pathname: "/user/dashboard-inbox",
            state : {
                menuItem : 'inbox',
            }
            });
        } else if (tabId == 'reportChanges') {
            appSummaryAPIService1(extProp).then(res => {
                resolve( res)
            })
        } else if (tabId == 'planSelection') {
            extProp.history.push({pathname: "/user/plan-selection",
            state : {
                menuItem : "planSelection"
            }
            });
        } 
    })
};
export const appSummaryAPIService1 = (extProp) => {
    let authToken = Storage.getItem('token')
    let consumerAccountId = Storage.getItem('consumerAccountId')
    let retrievalType = "ReportAChange";
    let userId = Storage.getItem('userId')
    return new Promise((resolve, reject) => { appSummaryAPIService(authToken, consumerAccountId, 0, userId, retrievalType)
        .then(resData => {
            let hasResourceLink = false;
            let hasReportLinkOpen = false;
            let hasOpenReportChangePopup = false;
            let isResourceLink = false;

            if (resData.applicationData && resData.applicationData.retrievedData && resData.applicationData.retrievedData.resDisable === true) {
                isResourceLink = true;
            }
            if (resData.statusCode === 200 || resData.statusCode === 204) {
                if (resData.statusCode === 200) {  
                    if (resData.applicationData && resData.applicationData.applicationType === "Application" && resData.applicationData && resData.applicationData.programStatus === "Submitted") {
                        hasReportLinkOpen = false;
                        isResourceLink = hasResourceLink;
                        hasOpenReportChangePopup = false;
                    } else if (resData.applicationData && resData.applicationData.applicationType === "ReportAChange" && resData.applicationData && resData.applicationData.programStatus === "In Process") {
                        hasReportLinkOpen = true;
                        isResourceLink = hasResourceLink;
                        hasOpenReportChangePopup = false;
                    } else if (resData.applicationData && resData.applicationData.applicationType === "Renew" && resData.applicationData && resData.applicationData.programStatus === "In Process") {
                        hasReportLinkOpen = true;
                        isResourceLink = hasResourceLink;
                        hasOpenReportChangePopup = false;
                    } else {
                        hasReportLinkOpen = false;
                        isResourceLink = hasResourceLink;
                        hasOpenReportChangePopup = false;
                    }
                }
                if (resData.statusCode === 204) {
                    if (resData.body && resData.body.data === null) {
						hasReportLinkOpen = false;
                        isResourceLink = hasResourceLink;
                        hasOpenReportChangePopup = true;
                    }
                }
                if (hasReportLinkOpen === true) {
                    resolve({    
                        applicationType : resData.applicationData && resData.applicationData.applicationType,
                        isPopupOpen: true,
                        hasReportLinkOpen : true
                    })
                }
                else if (hasReportLinkOpen === false) {
                    extProp.history.push({
                        pathname : "/user/reportchanges",
						state : {
                            hasOpenReportChangePopup: hasOpenReportChangePopup,
							isResourceLink: isResourceLink
                        }
                    });
                }
            }
    })
})
}