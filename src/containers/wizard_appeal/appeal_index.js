import React, { Component } from "react";
import WizardContextProvider, { WizardContext, ApealWizardProviderInstance } from "./appealContextProvider";
import { NavBar } from "../../components";
import PageTemplate from "./appealPageTemplate";
import Storage from '../../utils/storage';
import { getPersonList } from '../../actions/userDashboard/personListService';
import JSONSteps from './appealJSONSteps';
import { changeStepIDs, copyField, changingExistingStepDependencyId } from "../wizard/customControl";
import * as constants from "../wizard/commonConstant";
import moment from 'moment';
import Loader from '../../components/loader/loader';
import createSetTimeoutPolyFill from '../../createSetTimeoutPolyFill';
import './appealWizard.less';

class AppealWizard extends Component {
  constructor(props) {
    super(props);
    this.trackingId = Storage.getItem('trackingId');
    this.authToken = Storage.getItem('token');
    this.consumerAccountId = Storage.getItem('consumerAccountId');
    this.userId = Storage.getItem('userId');
    this.isSnapRemoved = false;
    
    Storage.setItem('newWizard', true);
    Storage.setItem('appealWizard', true);
    
    window.scrollTo(0, 0);   
    
    if(Storage.getItem('appealSteps'))
      this.state = { isDataLoaded: false, error: null }; 
    else
      this.state = { isDataLoaded: true, error: null }; 
    var self = this;

    let appealStepsIndex = Storage.getItem('appealStepIndex');
    
    if(!appealStepsIndex) {
      appealStepsIndex = 0;
    }
    // Stored steps
    createSetTimeoutPolyFill(() => {
     
      let appealStoredSteps = JSON.parse(Storage.getItem('appealSteps'));
      
      self.state = { isDataLoaded: true, error: null }; 
      if(appealStoredSteps && appealStoredSteps.length > 0) {
        JSONSteps.steps = appealStoredSteps;
        
        ApealWizardProviderInstance.setState({steps: appealStoredSteps}, () => ApealWizardProviderInstance.goToStep(parseInt(appealStepsIndex))());
       
      }
    }, 1000)
  }

  constructInitialValues = data => {
    const root = {};
    data.sections.forEach(s => {
      root[s.name] = {};

      s.fields && s.fields.forEach(f => {
        root[s.name][f.name] = f.initialValue;
      });
    });

    return root;
  };

  renderApplicationDataSavedSuccessfulModal = () => {
    return (
      <CustomModal
        {...props.applicationDataSavedSuccessfulModal}
        show={
          props.meMyHouseholdFormData.showApplicationDataSavedSuccessfulModal
        }
        onHide={props.closeAllModals}
        onModalButtonClick={() => props.closeAllModals()}
        secondaryButton={null}
      />
    );
  };

  handleSubmit = () => { };

  componentDidMount() {
      
    this.setURLprops(this.props);
    let stepsOFJS =JSONSteps.steps;
    let memberObj = []; 
    getPersonList().then((result) => {
      if (result.statusCode === 200 && result.data && result.data.personsList.length) {
         result.data.personsList.map(member => {
            memberObj.push({
              "value": member,
              "title": member
            });
         });
         
      } else {
        memberObj.push({
          "value": "",
          "title": ""
        });
      }
      stepsOFJS.forEach((stepObj) => {
        
        stepObj.memberStep && stepObj.sections.map((section) => {
          section.memberStep && section.fields.length && section.fields.map(fieldOfSec => {
           fieldOfSec.options = memberObj;
          })
        });
     });
     
     JSONSteps.steps = stepsOFJS;
     ApealWizardProviderInstance.setState({steps: stepsOFJS}); 
     
    }).catch(e => {
      this.setState({ error: e });
    });
  }
  componentWillUnmount() {
    Storage.removeItem('newWizard');
    Storage.removeItem('appealWizard');
    JSONSteps.isSubmitted = false;

    JSONSteps.reset();
    JSONSteps.steps.forEach(stepObj => {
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
  }

  render() {
    if (this.state.error)
      throw this.state.error;

    return (
      <WizardContext.Consumer>
        {({ currentStepIndex, steps, goToStep, saveasDraft, formingServerJSON,
          getValidation, moduleData, progressBarChanges, setURLprops,
          formingMembers, autoSave}) => {
          const initialValues = {};
          this.goToStep = goToStep;
          this.progressBarChanges = progressBarChanges;
          this.setURLprops = setURLprops;
          this.steps = steps;
          this.currentStepIndex = currentStepIndex;
          this.formingMembers = formingMembers;
          
          if (JSONSteps.steps != null)
            steps = JSONSteps.steps;

          steps.forEach(s => {
            initialValues[s && s.name] = this.constructInitialValues(s);
          });
          
          return (
            <div>
              {!this.state.isDataLoaded ? <Loader /> :
                <React.Fragment>
                  {steps.length > 0 ? <NavBar
                    stepIndex={currentStepIndex}
                    steps={steps}
                    goToStep={goToStep}
                  /> : <Loader />}
                  {steps.map((step, index) => (
                    <PageTemplate
                      {...this.props}
                      key={`wizardStep_${index + 1}`}
                      initialValues={initialValues}
                      stepName={step.name}
                      steps={steps}
                      documentsTypes={step.documentsTypes}
                      isShown={currentStepIndex === index}
                      onSubmit={goToStep(index + 1)}
                      goToStep={goToStep}
                      stepIndex={currentStepIndex}
                      formingServerJSON={formingServerJSON}
                      getValidation={getValidation}
                      moduleData={moduleData}
                    />
                  ))}
                </React.Fragment>
              }
            </div>
          );
        }}
      </WizardContext.Consumer>
    );
  }
}



export default (props) => (
  !JSONSteps.isStepsUpdated ? <Loader /> : <WizardContextProvider steps={JSONSteps.steps.filter(x => x.ShouldBeRendered == true)}>
    <AppealWizard {...props} />
  </WizardContextProvider>
);
