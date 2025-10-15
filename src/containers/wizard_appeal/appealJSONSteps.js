
import * as appealAndgrievance from "../../resources/json/enAppealGrievance.json";

import * as pageTemplateJson from "../../resources/json/enPageTemplateJson.json";
import * as AddMoreJson from "../../resources/json/enAddMoreJson.json";
import * as HeaderJSON from "../../resources/json/enHeaderJSON.json";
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
    static appealContent = {};

    static localCustom = {
        "PageTemplateJson": pageTemplateJson.default,
        "AddMoreJson": AddMoreJson.default,
        "ApplicationSummaryConstantJSON": ApplicationSummaryConstantJSON.default,
        "FooterJSON": FooterJSON.default,
        "HeaderJSON": HeaderJSON.default
    };


    static fetchApealJson() {
        let langCd = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : "en";

        const agent = new https.Agent({
            rejectUnauthorized: false
        });
        axios.defaults.headers.post['X-CSRF-Token'] = Storage.getItem('csrftoken');
        const endpoint = `${CONFIG.api.baseUrl}nodebackend/fetchConfigJson?`;
        let queryparams = `languageId=${langCd}`;
        queryparams += `&stateId=${CONFIG.defaultState}`;
        queryparams += '&screenName=AppealGrievance';

        const params = {
            authToken: Storage.getItem('token'),
            userId: Storage.getItem('userId'),
            langCd: langCd
        }

        return axios
            .post(endpoint + queryparams, params,
                { httpsAgent: agent }
            )
            .then(response => response.data);
    }

    static fetchAllJsons() {
        //let langCd = Storage.getItem('defaultLangCode') ? Storage.getItem('defaultLangCode') : "en";
        let langCd = "en";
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
        let memberSteps = this.moduleLevelSteps(appealAndgrievance.default);
        allSteps = [...memberSteps];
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
                    });
                    
                    let jsonCustomList = respJSON.data.customJsonList;

                    jsonCustomList.forEach(mod => {
                        JSONSteps.customData[mod.screenName] = mod.data
                    })
                }

                this.fetchApealJson().then(resJson =>  {
                    
                    if(respJSON && respJSON.data && resJson.statusCode === 200) {
                        let modJSON = this.moduleLevelSteps(resJson.data); 
                        JSONSteps.allSteps = modJSON;
                        JSONSteps.isStepsUpdated = true;
                        
                        resolve(JSONSteps.allSteps);
                    }
                    
                });
                
                //resolve(allModules)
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
                    
                    //response.length = 0;
                    if (!response.length > 0) {
                        let localSteps = this.setLocalJsons();
                        JSONSteps.allSteps = localSteps;
                        JSONSteps.steps = localSteps;
                        JSONSteps.isStepsUpdated = true;
                        JSONSteps.customData = JSONSteps.localCustom;

                        resolve(localSteps);
                    } else {
                        JSONSteps.allSteps = response;
                        JSONSteps.steps = response;
                        JSONSteps.isStepsUpdated = true;
                        resolve(JSONSteps.allSteps);
                    }
                })

            })
        } catch (error) {
            let localSteps = this.setLocalJsons();
            JSONSteps.allSteps = localSteps;
            JSONSteps.steps = localSteps;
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
        JSONSteps.steps.forEach(stepObj => {
            stepObj.modified=false;
            stepObj.modifiedInReportChange=false;
            stepObj.sections.forEach(stepSec => {
              if(stepSec.ShouldNotBeRendered === false){
                stepSec.ShouldNotBeRendered = true;   
              }  
              stepSec.fields.map(field => {
                field.currentValue = field.initialValue;
                field.errorMessage = ""
                field.errorType = "";
                if(field.component === 'checkBoxList'){
                  field.options.forEach(opt => {
                    opt.checked = false;
                  });
                }
              })
            })
        });
        JSONSteps.steps = JSONSteps.allSteps && JSONSteps.allSteps.length > 0 ? JSON.parse(JSON.stringify(JSONSteps.allSteps.filter(x => x.ShouldBeRendered == true))) : [];
        
    }
    static original() {
        return JSON.parse(JSON.stringify(JSONSteps.allSteps))
    }



}

