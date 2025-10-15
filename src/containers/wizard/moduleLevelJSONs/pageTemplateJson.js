import JSONSteps from '../jsonSteps';
import AppealJSONSteps from '../../wizard_appeal/appealJSONSteps' ;
import Storage from '../../../utils/storage';
export const getLangCdTxtJson = () => {
  if(Storage.getItem('appealWizard')) {
    return AppealJSONSteps.customData.PageTemplateJson
  } else {
    return JSONSteps.customData.PageTemplateJson
  }
}

export const moduleList = ["EmploymentQuestions","OtherIncomeEmploymentQuestions","DeductionQuestions","ExpensesQuestions","healthInsuranceInformationQuestions","EducationandTrainingQuestions","AddInformationQuestions"]