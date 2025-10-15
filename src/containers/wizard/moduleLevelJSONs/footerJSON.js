import JSONSteps from "../jsonSteps";
import AppealJSONSteps from '../../wizard_appeal/appealJSONSteps' ;
import Storage from '../../../utils/storage';

export const getFooterLangJson = () => {
  if(Storage.getItem('appealWizard')) {
    return AppealJSONSteps.customData.FooterJSON
  } else {
    return JSONSteps.customData.FooterJSON;
  }
}