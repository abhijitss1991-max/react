
import * as meAndMyHousehold from "../../resources/json/enMeAndMyHouseholdJSON.json";
import * as incomeSteps from "../../resources/json/enIncomeJSON.json";
import * as expensesSteps from "../../resources/json/enExpensesAndDeductionsJSON.json";
import * as deductionsSteps from "../../resources/json/enDeductionsJSON.json";
import * as educationAndTrainingSteps from "../../resources/json/enEducationAndTrainingJSON.json";
import * as resourceSteps from "../../resources/json/enResourcesJSON.json";
import * as healthInsuranceInformation from "../../resources/json/enHealthInsuranceInfoJSON.json";
import * as whatsNextSteps from "../../resources/json/enWhatsNextJSON.json";
import * as voterRegistrationSteps from "../../resources/json/enVoterRegistrationJSON.json";
import * as applicationSummarySteps from "../../resources/json/enApplicationSummaryJSON.json";
import * as submitApplicationSteps from "../../resources/json/enSubmitApplicationJSON.json";
import * as additionalInformationSteps from "../../resources/json/enAdditionalInformationJSON.json";

import * as pageTemplateJson from "../../resources/json/enPageTemplateJson.json";
import * as AdditionalInformationIntro from "../../resources/json/enAdditionalInformationIntro.json";
import * as AddMoreJson from "../../resources/json/enAddMoreJson.json";
import * as HouseholdMemberRelationshipMatrixJson from "../../resources/json/enHouseholdMemberRelationshipMatrixJson.json";
import * as HouseHoldMembersPrgInfoJSON from "../../resources/json/enHouseHoldMembersPrgInfoJSON.json";
import * as IncomeIntroductionJson from "../../resources/json/enIncomeIntroductionJson.json";
import * as OtherIncomeIntroductionJson from "../../resources/json/enOtherIncomeIntroductionJson.json";
import * as EducationAndTrainingIntro from "../../resources/json/enEducationAndTrainingIntro.json";
import * as HeaderJSON from "../../resources/json/enHeaderJSON.json";
import * as ExpenseAndDeductionIntro from "../../resources/json/enExpenseAndDeductionIntro.json";
import * as HealthInsuranceInfoIntro from "../../resources/json/enHealthInsuranceInfoIntro.json";
import * as ResourcesIntro from "../../resources/json/enResourcesIntro.json";
import * as ApplicationSummaryConstantJSON from "../../resources/json/enApplicationSummaryConstantJSON.json";
import * as FooterJSON from "../../resources/json/enFooterJSON.json";

import https from 'https';
import axios from 'axios';
import CONFIG from '../../config/index';
import Storage from "../../utils/storage.js";
import createSetIntervalPolyFill from '../../createSetIntervalPolyFill'

export default class JSONSteps {


    static moduleLevelSteps(stepsObj) {
        let steps = stepsObj.steps;
        let sModule = stepsObj.module;
        if (steps && steps.length > 0) {
            let fStep = steps[0];
            fStep["module"] = sModule;
            steps[0] = fStep;
        }
        return steps;
    }

    static programList = [];
    static isSubmitted = false;
    static customData = {}
    static allSteps = [];

    static localCustom = {
        "PageTemplateJson": pageTemplateJson.default,
        "AdditionalInformationIntro": AdditionalInformationIntro.default,
        "AddMoreJson": AddMoreJson.default,
        "HouseholdMemberRelationshipMatrixJson": HouseholdMemberRelationshipMatrixJson.default,
        "HouseHoldMembersPrgInfoJSON": HouseHoldMembersPrgInfoJSON.default,
        "IncomeIntroductionJson": IncomeIntroductionJson.default,
        "OtherIncomeIntroductionJson": OtherIncomeIntroductionJson.default,
        "EducationAndTrainingIntro": EducationAndTrainingIntro.default,
        "ExpenseAndDeductionIntro": ExpenseAndDeductionIntro.default,
        "HealthInsuranceInfoIntro": HealthInsuranceInfoIntro.default,
        "ResourcesIntro": ResourcesIntro.default,
        "ApplicationSummaryConstantJSON": ApplicationSummaryConstantJSON.default,
        "FooterJSON": FooterJSON.default,
        "HeaderJSON": HeaderJSON.default
    };



    static fetchAllJsons() {
        let langCd = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : "en";
        return new Promise((resolve, reject) => {
            const agent = new https.Agent({
                rejectUnauthorized: false
            });
            const headers = {
                // token: CONFIG.fakeToken
            };

            axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
            const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson/fetchAllJson`;

            const params = {
                authToken: Storage.getItem('token'),
                userId: Storage.getItem('userId'),
                langCd: langCd
            }
            axios
                .post(endpoint, params,
                    { httpsAgent: agent, headers }
                ).catch(err => reject(err))
                .then(response => {
                    if (response) resolve(response.data);
                })
        })
    }

    static setLocalJsons() {
        let allSteps;
        let memberSteps = this.moduleLevelSteps(meAndMyHousehold.default);
        let income = this.moduleLevelSteps(incomeSteps.default);
        let expenses = this.moduleLevelSteps(expensesSteps.default);
        let healthInsurance = this.moduleLevelSteps(healthInsuranceInformation.default);
        let submitApplication = this.moduleLevelSteps(submitApplicationSteps.default);
        let whatsNext = this.moduleLevelSteps(whatsNextSteps.default);
        let deductions = this.moduleLevelSteps(deductionsSteps.default);
        let voterRegistration = this.moduleLevelSteps(voterRegistrationSteps.default);
        let resources = this.moduleLevelSteps(resourceSteps.default);
        let additionalInformation = this.moduleLevelSteps(additionalInformationSteps.default);
        let educationAndTraining = this.moduleLevelSteps(educationAndTrainingSteps.default);
        let appSummary = this.moduleLevelSteps(applicationSummarySteps.default);

        allSteps = [...memberSteps, ...income, ...expenses, ...deductions, ...healthInsurance, ...resources, ...educationAndTraining, ...additionalInformation, ...appSummary, ...submitApplication, ...whatsNext, ...voterRegistration];
        JSONSteps.isStepsUpdated = true;
        JSONSteps.allSteps = allSteps;
        return allSteps;

    }

    static getAzureJsons() {
        let allModules = [];
        const { setIntervalPolyFill, clearIntervalPolyFill } = createSetIntervalPolyFill();
        return new Promise((resolve, reject) => {
            // added below condition for refresh sceario after new token get update only service call will trigger
            var interval = setIntervalPolyFill(() => {
                if (Storage.getItem('isFirstTime') === "false") {
                    this.fetchAllJsons().then(respJSON => {                        
                        if (respJSON && respJSON.data && respJSON.data.moduleData.length > 0 && respJSON.data.customJsonList.length > 0) {
                            let jsonList = respJSON.data.moduleData;
                            jsonList.forEach(mod => {
                                let modJSON = this.moduleLevelSteps(mod.data);
                                allModules = [...allModules, ...modJSON]
                            })
                            let jsonCustomList = respJSON.data.customJsonList;
                            jsonCustomList.forEach(mod => {
                                JSONSteps.customData[mod.screenName] = mod.data
                            })
                        }
                        resolve(allModules)
                    }).catch(err => {
                        resolve([])
                    })
                    clearIntervalPolyFill(interval);
                }
            }, 1000);
        })
    }

    static getSteps() {
        try {
            return new Promise(resolve => {
                this.getAzureJsons().then(response => {
                    if (!response.length > 0) {
                        let localSteps = this.setLocalJsons();
                        JSONSteps.allSteps = localSteps;
                        JSONSteps.isStepsUpdated = true;
                        JSONSteps.customData = JSONSteps.localCustom;
                        resolve(localSteps);
                    } else {
                        JSONSteps.allSteps = response;
                        JSONSteps.isStepsUpdated = true;
                        resolve(JSONSteps.allSteps);
                    }
                })
            })
        } catch (error) {

            let localSteps = this.setLocalJsons();
            JSONSteps.allSteps = localSteps;
            JSONSteps.isStepsUpdated = true;
            JSONSteps.customData = JSONSteps.localCustom;
        }


    }

    static isStepsUpdated = false;
    static steps = JSONSteps.allSteps && JSONSteps.allSteps.length > 0 ? JSON.parse(JSON.stringify(JSONSteps.allSteps.filter(x => x.ShouldBeRendered == true))) : [];

    static get() {
        return JSONSteps.steps
    }

    static reset() {
        JSONSteps.isSubmitted = false;
        JSONSteps.steps = JSONSteps.allSteps && JSONSteps.allSteps.length > 0 ? JSON.parse(JSON.stringify(JSONSteps.allSteps.filter(x => x.ShouldBeRendered == true))) : [];
    }
    static original() {
        return JSON.parse(JSON.stringify(JSONSteps.allSteps))
    }



}

