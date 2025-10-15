import JSONSteps from '../jsonSteps';
import AppealJSONSteps from '../../wizard_appeal/appealJSONSteps' ;
import Storage from '../../../utils/storage';

export const getLangBasedJsonforHeader = () => {
    let data;
    if(Storage.getItem('appealWizard')) {
        data = AppealJSONSteps.customData.HeaderJSON
    } else {
        data = JSONSteps.customData.HeaderJSON
    }
    
    if(data)
        return data.config
    else 
        return data
}