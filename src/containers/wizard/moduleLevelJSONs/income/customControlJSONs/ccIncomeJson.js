import JSONSteps from '../../../jsonSteps';

export const getIntroductionPageBasedOnLang = (categoryCode) =>{
    if(categoryCode === "income") {
        return JSONSteps.customData.IncomeIntroductionJson
    } else if (categoryCode === "otherIncome") {
        return JSONSteps.customData.OtherIncomeIntroductionJson
    }  
 }