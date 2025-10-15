import React, { Component } from 'react';
import { FormSection, reduxForm } from 'redux-form';
import { Row, Col } from 'react-bootstrap';
import Button from '@material-ui/core/Button';
import AppealFormGenerator from './appealFormGenerator';
import CustomModal from '../../components/modal/customModal';
import Footer from '../../components/footer/footer';
import { getIcon } from '../../assets/icons/Icon';
import {getFooterLangJson} from '../wizard/moduleLevelJSONs/footerJSON';
import Survey from '../../components/Survey/Survey';
import Divider from '@material-ui/core/Divider';
import { withStyles } from '@material-ui/core/styles';
import {getLangCdTxtJson,moduleList} from '../wizard/moduleLevelJSONs/pageTemplateJson';
import { submitAppealService } from '../../actions/appealGrievances/appealGrievancesService';

import Storage from '../../utils/storage';
import { ApealWizardProviderInstance } from './appealContextProvider';
import JSONSteps from "./appealJSONSteps"


const drawerWidth = 240;
const styles = theme => ({
  root: {
    display: "flex"
  },
  drawer: {
    [theme.breakpoints.up("md")]: {
      width: drawerWidth,
      flexShrink: 0
    }
  },
  appBar: {
    [theme.breakpoints.up("md")]: {
      width: `calc(100% - ${drawerWidth}px)`,
      marginLeft: drawerWidth
    }
  },
  menuButton: {
    marginRight: theme.spacing(2),
    [theme.breakpoints.up("md")]: {
      display: "none"
    }
  },
  // necessary for content to be below app bar
  toolbar: theme.mixins.toolbar,
  drawerPaper: {
    width: drawerWidth
  },
  content: {
    flexGrow: 1,
    padding: theme.spacing(3)
  }
});

const iterate = obj => {
  Object.keys(obj).forEach(key => {
    if (typeof obj[key] === "object") {
      iterate(obj[key]);
    }
  });
};
const rightChevron = getIcon({ name: "rightChevron", size: 22 });
const validate = values => {
  //debugger;

  if (typeof values.step1 === "undefined") return;

  iterate(values);
  const errors = {};

  errors.step1 = {};
  errors.step1.headofhouseholdInfo = {};
  //  errors.step1.headofhouseholdInfo.firstName = 'Required';

  if (!values.step1.headofhouseholdInfo.firstName) {
    errors.step1.headofhouseholdInfo.firstName = "Required";
  }

  //} else if (values.firstName.length < 2) {
  //    errors.firstName = 'Minimum be 2 characters or more'
  //}
  //if (!values.email) {
  //    errors.email = 'Required'
  //} else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(values.email)) {
  //    errors.email = 'Invalid email address'
  //}
  //if (!values.lastName) {
  //    errors.lastName = 'Required'
  //} else if (values.lastName.length < 2) {
  //    errors.lastName = 'Minimum be 2 characters or more'
  //}

  return errors;
};

const goToStep = null;
export let pageTemplateInstance = null;
class PageTemplate extends Component {
  
	constructor(props) {
		super(props);
		pageTemplateInstance = this;
		this.state = {
			showAppUpdateStatus: false,
			voterRegPopup: false,
			snapSubmit:false,
			title: 'Application Data Saved Successfully',
			ok: 'OK',
			showDate: false,
			currentDate: null,
			openLeftMenu: true,
			mobileOpen : false,
			showVideo: false,
			dataEditConfirm:false,
      isSubmitSuccess:false,
      error: null,
      showSurveyModal:false,
      surveySwitchOff:true
		};
    const self =this;
	}

  onToggleModal = resubmit => {
  	this.setState({ showAppUpdateStatus:false,isSubmitSuccess:true,reSubmit:false},()=>{
      this.props.history.push("/user/dashboard");
			
    });
    ApealWizardProviderInstance.setState({isSaveSuccess:false});
    
  };

  validateForm = (index, steps) => {
    //debugger;
    const section = steps[index - 1].sections;

    const fields = section.fields;

    //debugger;
    this.goToStep(index)();
  };

  goBack = currIndex => {
    //debugger;
    let index = 0;
    if(currIndex === 0) {
      return this.props.history.push('/user/dashboard');
    }
    if (currIndex > 0) index = currIndex - 1;
    else index = 0;
		this.showDate(false)
  	this.goToStep(index)();	
	};


  turnoffSurvey = () => {
		this.setState({ surveySwitchOff: false });
	};

	onSurveyCloseHandle = (isSubmitted,isSurveyPosted=false) => {
		this.setState(
			{
				showSurveyModal: false
			},
			() => {
				if (isSubmitted) {
          if(isSurveyPosted){
            this.turnoffSurvey();
            this.props.history.push("/user/dashboard")
          }else{
            this.props.history.push("/user/dashboard")
          }					  
				} else {
					this.turnoffSurvey();
					return false;
				}
			}
		);
	};

	renderSurveyModal = modalState => {
		return (
			<Survey
				showSurveyModal={modalState}
				screenName="voterRegistration"
				showPromptModal={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		);
	};
	voterClosePopup = () => {
  	//debugger;
		this.setState({voterRegPopup: false})
		this.props.history.push("/user/dashboard")
	};

  goForward = (currIndex,isSave,isCompleteApp) => {
  	let index = 0;
  	if (currIndex < this.steps.length - 1) index = currIndex + 1;
  	else index = currIndex;  
		this.showDate(false);
		this.goToStep(index,"","","",isSave,isCompleteApp)();
  };

    
  showDate = val => {
    this.setState({ showAppUpdateStatus: val,showDate: val,
      currentDate: new Date().toLocaleString('default',{month: '2-digit',day: '2-digit',year: 'numeric',minute: '2-digit',hour: '2-digit'}) });
	}
	
  goBackToQues = module => {
  	let index = 0;
  	if (moduleList.includes(module)) {
  		this.steps.forEach((step, sindex) => {
  			if (step.name && step.name.toLowerCase() === module.toLowerCase()) {
  				index = sindex;
  				return this.goToStep(index)();
  			}
  		});
  	}
	}
	goToModule = (module,stepIndex) => {
		let index = 0;  
		var count = 0;
		var scount = 0
		var step = this.props.steps[stepIndex];
		count = this.getValidation(step,count,this.props.steps) 
    let modindex = this.steps.findIndex(m=>m.module && m.module.value===module)
		this.setState({modIndex:modindex})
		let isModified= false;
			let isModifiedData = this.steps.filter((s, i) => s.modified===true);
			if(isModifiedData && isModifiedData.length>0){
				isModified=true
			}
  	if(!ApealWizardProviderInstance.state.isSaved && isModified){		
			this.setState({dataEditConfirm:true})
		}else if(count!==0 || scount!==0){
			this.setState({dataEditConfirm:true})
		}
  else{
		this.steps.forEach((step, sindex) => {
			if (step.module && step.module.value.toLowerCase() === module.toLowerCase()) {
				index = sindex;			
				if(sindex>stepIndex){				
					if(count===0){
						this.props.history.push("/user/"+module);
						ApealWizardProviderInstance.setState({currentModule: module})
						return this.goToStep(index,false,true,"",true,true)();
					}	
				}else{
					this.props.history.push("/user/"+module);
          ApealWizardProviderInstance.setState({currentModule: module})
						return this.goToStep(index,false,true,"",true,true)();
				}						
				
			}
		});
	}
  	
	}		


	goToModuleNew = (module,stepIndex) => {
		this.setState({isNxtClk:false})
		let index = 0;  
		var count = 0;
		var scount = 0
		var step = this.props.steps[stepIndex];
		count = this.getValidation(step,count,this.props.steps) 
    let modindex = this.steps.findIndex(m=>m.module && m.module.value===module)
		this.setState({modIndex:modindex})
		let isModified= false;
			let isModifiedData = this.steps.filter((s, i) => s.modified===true);
			if(isModifiedData && isModifiedData.length>0){
				isModified=true
			}
  	if(!ApealWizardProviderInstance.state.isSaved && isModified){		
			this.setState({dataEditConfirm:true})
		}else if(count!==0 || scount!==0){
			this.setState({dataEditConfirm:true})
		}
  else{
		this.steps.forEach((step, sindex) => {
			if (step.module && step.module.value.toLowerCase() === module.toLowerCase()) {
				index = sindex;			
				if(sindex>stepIndex){				
					if(count===0){
					//	this.props.history.push("/user/"+module);
          ApealWizardProviderInstance.setState({currentModule: module})
						return this.goToStep(index,false,true,"",true,true)();
					}	
				}else{
				//	this.props.history.push("/user/"+module);
        ApealWizardProviderInstance.setState({currentModule: module})
						return this.goToStep(index,false,true,"",true,true)();
				}						
				
			}
		});
	}
  	
	}		


	onToggleDataConfirmCloseModal = (e) =>{
		this.setState({dataEditConfirm:false});	
	}
	onToggleDataConfirmModal = (e) =>{
		ApealWizardProviderInstance.setState({modIndex:this.state.modIndex})
		this.props.appSummaryAPIService(true,this.state.modIndex); 
		this.setState({dataEditConfirm:false}); 
	}
	onToggleDataSubmitCloseModal = () =>{
		ApealWizardProviderInstance.setState({submitInfo:false})
	}

  handleDrawerToggle = mobileOpen => {
    this.setState({ mobileOpen: !mobileOpen });
  };

  onShowVideo = (e,stepName) => {
  	e.preventDefault();
    // Below line to fetch Module name for App-Insight
    let module = this.steps.filter(s=>s.module && s.module.value===ApealWizardProviderInstance.state.currentModule);
				if(module && module.length>0){
          let moduleTextName = module[0].module.name;
        }
        
	try { window.appInsights.trackEvent(stepName, { 'eventName': 'Video Started;'+moduleTextName }); }
	catch { 
    // console.log('trackevent not working'); 
  }
  	this.setState({
  		showVideo: true
  	});
  }
  onHideVideo = (e) => {
  	e.preventDefault();
  	this.setState({
  		showVideo: false
  	});
	}
	


	videoAndHelpText = (stepName) => {
	
		const templateContent = getLangCdTxtJson();
		let videoAndHelpTextArr = [];

			if (stepName.toLowerCase() === 'submitapplication') {
				videoAndHelpTextArr = templateContent.submitTextHeader;
			}else if (stepName.toLowerCase() === 'whatsnextpage') {
				videoAndHelpTextArr = templateContent.whatsNextTextHeader;
			}else if (stepName.toLowerCase() === 'voterregistrationfrontpage') {
				videoAndHelpTextArr = templateContent.voterTextHeader;
			}else{
				let module = this.steps.filter(s=>s.module && s.module.value===ApealWizardProviderInstance.state.currentModule);
				if(module && module.length>0){
					let currMod = [templateContent.descheader,{
						text:templateContent.desscHelp+module[0].module.name,
						description:templateContent.desscHelp+module[0].module.name
					}]
					videoAndHelpTextArr = currMod
				}else{
					videoAndHelpTextArr = templateContent.descriptionTextHeader;
				}
			
			}
		return videoAndHelpTextArr;
	}

  renderDashboardHeaderLinks = (stepName) => {
		let getVideoAndHelpText = this.videoAndHelpText(stepName);
  	for (let i=0;i<getVideoAndHelpText.length;i++) {
  		this.props.content.dashboardHeaderLinks[i].text = getVideoAndHelpText[i].text;
  	}
  	return this.props.content.dashboardHeaderLinks.map((item, i) => {
  		return (
  			<React.Fragment key={`dashboard-header-link-${item.id}-${i}`}>
  				{item.show ? (
  					<div
  						className="dashboard-header-link">
  						{ item.href !== '/src/resources/videos/instruction_video.mp4' &&
                <a
                  href={item.href || ""}
                  target={item.target || "_blank"}
                  className="d-flex align-items-center"
                >
                  {item.iconDetails && (
                    <img
                      src={item.iconDetails.url || ""}
                      alt={item.iconDetails.altText || ""}
                      className="mr-2"
                    />
                  )}
                  <p className="my-0">{item.text}</p>
                </a>
              }

              {item.href === "/src/resources/videos/instruction_video.mp4" && (
                <React.Fragment>
                	<a
                		href=""
                		onClick={/* istanbul ignore next */(e) => this.onShowVideo(e,stepName)}
						className="d-flex align-items-center video-link">
                		{item.iconDetails &&
                      <img
                        src={item.iconDetails.url || ""}
                        alt={item.iconDetails.altText || ""}
                        className="mr-2"
                      />
                    }
                    <p className="my-0">{item.text}</p>
                  </a>
                  
                </React.Fragment>
              )}
            </div>
          ) : (
            ""
          )}
        </React.Fragment>
      );
    });
  };

  submitApplication = (obj,isCompleteApp,stepIndex,steps) =>{
    
    submitAppealService(obj).then(
      res => {
        this.submitIndex = stepIndex
        if(res && !res.sucess && res.statusCode===500){
          JSONSteps.isSubmitted = true
          //this.setState({reSubmit:true})
          this.setState({isSubmitSuccess:false});
        } 
        else if(res.success){
          
          Storage.removeItem('appealStepIndex');
          Storage.removeItem('appealSteps');
          JSONSteps.reset();
            JSONSteps.isSubmitted = true;
            this.setState({isSubmitSuccess:true});
            //after submitting the application clearing modified varaible
            steps.filter(s=>s.modified=false);
            steps.filter(s=>s.modifiedInReportChange=false);
            
            ApealWizardProviderInstance.setState({submitCompleted:true,steps:steps},()=>{
              this.goForward(stepIndex,true,isCompleteApp);
            });
          //}
        }else{
          this.setState({isSubmitSuccess:false})
        }
      },
      err =>{
        console.error();
      })
      .catch(e => {
        this.setState({error : e});
      })
  }
  /**
   * Function Name: snapStepSubmit
   * Below function is to submit the form
   * Param1: stepIndex: Current form step index
   * Param2: isComleteApp: Boolean, should be true is user is submitting the entire form
   */
  snapStepSubmit = (stepIndex, isCompleteApp) => {
    let obj = {};
    var count = 0;
    let steps = this.props.steps;
    var step = this.props.steps[stepIndex];
    count = this.getValidation(step,count,this.props.steps, obj, stepIndex) 
      //checking snap status
    let snapStatus = ApealWizardProviderInstance.state.esnapSubmit;
    if(count===0){
			this.setState({reSubmit:false,isSubmitSuccess:true})
      let eSnapSubmitVal = isCompleteApp ? false : true;
      ApealWizardProviderInstance.setState({esnapSubmit:eSnapSubmitVal,isCompleteApp:isCompleteApp,submitCompleted:false},()=>{
         //calling here due to updating the snap and disabling fields     
        obj=this.formingServerJSON(this.props.steps,obj,stepIndex,'','','','',isCompleteApp);
        this.submitApplication(obj,isCompleteApp,stepIndex,steps);  
      });     
    }else{
      
			if(isCompleteApp){
				window.scrollTo(0, 0);
			}
		}
  }

  getSteps = stepName => {
    switch (stepName) {
      case "otherIncomeWorkerCompensation":
        return (
          <div className="dashboard-header-link cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() =>
                this.goBackToQues("OtherIncomeEmploymentQuestions")
              }
            >
              <p className="my-0">
                &lt; <span>{this.templateContent.otherIncomeQuestions}</span>
              </p>
            </a>
          </div>
        );

      case "deductionInformation":
        return (
          <div className="dashboard-header-link cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() => this.goBackToQues("DeductionQuestions")}
            >
              <p className="my-0">
                &lt;{" "}
                <span>{this.templateContent.backToDeductionQuestions}</span>
              </p>
            </a>
          </div>
        );

      case "expensesInformation":
        return (
          <div className="dashboard-header-link cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() => this.goBackToQues("ExpensesQuestions")}
            >
              <p className="my-0">
                &lt; <span>{this.templateContent.backToExpenseQuestions}</span>
              </p>
            </a>
          </div>
        );
      case "insuranceInformation":
        return (
          <div className="dashboard-header-link cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() =>
                this.goBackToQues("healthInsuranceInformationQuestions")
              }
            >
              <p className="my-0">
                &lt;{" "}
                <span>
                  {this.templateContent.backToHealthInsuranceQuestions}
                </span>
              </p>
            </a>
          </div>
        );
      case "educationandTrainingInformationDetails":
        return (
          <div className="dashboard-header-link cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() => this.goBackToQues("EducationandTrainingQuestions")}
            >
              <p className="my-0">
                &lt;{" "}
                <span>
                  {this.templateContent.backToEducationTrainingQuestions}
                </span>
              </p>
            </a>
          </div>
        );
      case "AdditionalInformationDetails":
        return (
          <div className="dashboard-header-link cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() => this.goBackToQues("AddInformationQuestions")}
            >
              <p className="my-0">
                &lt;{" "}
                <span>{this.templateContent.backToAdditionalQuestions}</span>
              </p>
            </a>
          </div>
        );
      default:
        return (
          <div className="dashboard-header-link  cstm-back-link">
            <a
              href="javascript:void(0)"
              className="d-flex align-items-center"
              onClick={() => this.goBackToQues("EmploymentQuestions")}
            >
              <p className="my-0">
                &lt; <span>{this.templateContent.employmentQuestions}</span>
              </p>
            </a>
          </div>
        );
    }
  };

  render() {
    if(this.state.error)throw this.state.error;
    //debugger;
    const {
      handleSubmit,
      isShown,
      stepName,
      goToStep,
      steps,
      saveasDraft,
      stepIndex,
      formingServerJSON,
      getValidation,
    } = this.props;
    //debugger;
    this.templateContent = getLangCdTxtJson();
    this.goToStep = goToStep;
    this.steps = steps;
    this.formingServerJSON = formingServerJSON;
    this.getValidation = getValidation;
    if (!isShown) {
      return <div />;
    }
    
    const handleSubmit1 = event => {
      //debugger;
      event.preventDefault();
      let sDraftClassName;

      // if(event.nativeEvent.submitter){
      //   sDraftClassName = event.nativeEvent.submitter.className.split(" ");
      // }else {
      //   sDraftClassName = event.nativeEvent.explicitOriginalTarget.offsetParent.className.split(" ");
      // }
      // sDraftClassName = sDraftClassName[sDraftClassName.length - 1];
      // if (sDraftClassName === "saveAsDraft") {
      //this.setState({ showAppUpdateStatus: true });
      //}
    };
    const openLeftMenu = openLeftMenu => {
      this.setState({ openLeftMenu: !openLeftMenu });
    };
    const click = () => {};

    const { window } = this.props;

    // const [mobileOpen, setMobileOpen] = React.useState(false);

    const drawer = (
      <div>
        <Divider />
        <Col className="leftMenuBar" style={{ padding: 0, flex: 4 }}>
          <div className="sidebar">
            <div className="line-container">
              <div className="first-line">
                {this.templateContent.application}
              </div>
              <div className="second-line">{this.templateContent.progress}</div>
            </div>
            {this.props.moduleData &&
              this.props.moduleData.map((m,index) =>
                m.isResDisable ? (
                  <div
                    className="module-disabled"
                    style={{ cursor: "not-allowed" }}
                    key={index}
                  >
                    <div className={`first-option first-active`}>
                      {m.moduleName ? m.moduleName : m.module}
                    </div>
                    {m.progressBar ? (
                      <div className="progress-width"></div>
                    ) : null}
                  </div>
                ) : (
                  <div className={`${!m.disabled ? "" : "module-disabled"}`} key={index}>
                    <div
                      className={`first-option first-active`}
                      style={{
                        cursor: `${
                          (m.enable && !m.disabled) ||
                          (m.completed && !m.disabled)
                            ? "pointer"
                            : "not-allowed"
                        }`
                      }}
                      onClick={() => {
                        (m.enable && !m.disabled) ||
                        (m.completed && !m.disabled)
                          ? this.goToModule(m.module, stepIndex)
                          : null;
                      }}
                    >
                      {m.moduleName ? m.moduleName : m.module}
                    </div>
                    {m.progressBar ? (
                      <div
                        className="progress-width"
                        style={{
                          cursor: `${
                            (m.enable && !m.disabled) ||
                            (m.completed && !m.disabled)
                              ? "pointer"
                              : "not-allowed"
                          }`
                        }}
                        onClick={() => {
                          (m.enable && !m.disabled) ||
                          (m.completed && !m.disabled)
                            ? this.goToModule(m.module, stepIndex)
                            : null;
                        }}
                      >
                        <div
                          className={`${
                            m.completed
                              ? "progress-line-complete"
                              : `${m.enable ? "progress-line" : ""}`
                          }`}
                        ></div>
                      </div>
                    ) : null}
                  </div>
                )
              )}
          </div>
        </Col>
      </div>
    );

    const container =
      window !== undefined ? () => window().document.body : undefined;
    //const container = () => window().document.body;

    const { classes } = this.props;
    
    return (
      
      <div>
        <form
          onSubmit={handleSubmit1}
          style={{ padding: 0 }}
          name="myform"
          noValidate
          className="appeal-wizard-dashboard-container"
        >
          
          <div style={{ display: "flex" }}>
            <FormSection name={stepName} component="div">
              <Col
                className="appeal-wizard-dashboard-col"
              >
                <div
                  className={`dashboard-container ${ "theme-background-light-grey"}`}
                  id={"dashboard"}
                >
                  {this.props.content && this.props.content.dashboardHeaderLinks &&
                    this.props.content.dashboardHeaderLinks.length > 0 && (
                      <div className="row dashboard-support-links">
                        {steps[stepIndex].linkRequired === true ? (
                          <div
                            className="d-flex flex-column flex-sm-row
        dashboard-header-link cstm-headerLink-mrgn col-md-4"
                          >
                            {steps[stepIndex].linkRequired === true
                              ? this.getSteps(steps[stepIndex].name)
                              : null}
                          </div>
                        ) : null}
                        <div
                          className={
                            steps[stepIndex].linkRequired === true
                              ? `d-flex flex-column flex-sm-row
        justify-content-end dashboard-header-link mb-3 col-md-8`
                              : `d-flex flex-column flex-sm-row
        justify-content-end dashboard-header-link mb-3 col-md-12`
                          }
                        >
                          {steps[stepIndex].sections &&
                          steps[stepIndex].sections.length > 0 &&
                          steps[stepIndex].sections[0].fields.length > 0 &&
                          steps[stepIndex].sections[0].fields[0]
                            .introductionPage === true
                            ? null
                            : this.renderDashboardHeaderLinks(
                                steps[stepIndex].name
                              )}
                        </div>
                      </div>
                    )}
                </div>
                <div className="container wrapper-1">
                  {(steps[stepIndex].sections &&
                    steps[stepIndex].sections.length > 0 &&
                    steps[stepIndex].sections[0].fields.length > 0 &&
                    (steps[stepIndex].sections[0].fields[0].introductionPage ===
                      true ||
                      steps[stepIndex].sections[0].fields[0].isWhatsNextPage ===
                        true)) ||
                  (steps[stepIndex].module &&
                    steps[stepIndex].module.value &&
                    steps[stepIndex].module.value ===
                      "application-summary") ? null : (
                    <div className="caution">
                      {this.templateContent.allFieldsMandatory_1}&nbsp;{" "}
                      <span style={{ color: "#c92500" }}>
                        {" "}
                        {this.templateContent.allFieldsMandatory_2}{" "}
                      </span>
                      &nbsp; {this.templateContent.allFieldsMandatory_3}
                    </div>
                  )}
                  <AppealFormGenerator steps={steps}/>
                  {steps[stepIndex].ProgramType &&
                  steps[stepIndex].ProgramType === "snap" ? (
                    <div className="">
                      <div>
                        <b>
                          {this.templateContent.date} {":"}
                        </b>
                        {new Date()
                          .toLocaleString()
                          .split(/(?:AM|PM)+/)[0]
                          .replace(",", "")}{" "}
                      </div>
                      <br></br>
                      <Button
                        variant="contained"
                        type="submit"
                        disabled={
                          steps[stepIndex].ProgramType &&
                          steps[stepIndex].ProgramType === "snap" &&
                          ApealWizardProviderInstance.state.esnapSubmit
                        }
                        className={
                          steps[stepIndex].ProgramType &&
                          steps[stepIndex].ProgramType === "snap" &&
                          ApealWizardProviderInstance.state.esnapSubmit
                            ? "disabledButton submit"
                            : "submit"
                        }
                        onClick={() => {
                          this.snapStepSubmit(stepIndex, false);
                        }}
                      >
                        {this.templateContent.submit}
                      </Button>
                    </div>
                  ) : steps[stepIndex].name === "submitApplication" ? (
                    <div className="">
                      <div>
                        <b>
                          {this.templateContent.date} {": "}
                        </b>
                        {new Date().toLocaleString("default", {
                          month: "2-digit",
                          day: "2-digit",
                          year: "numeric",
                          minute: "2-digit",
                          hour: "2-digit"
                        })}{" "}
                      </div>
                    </div>
                  ) : null}
                  <div>
									{steps[stepIndex].name === "voterRegistrationFrontPage" ? 
									<div style={{textAlign: "center"}}>
									<Row className="mainDivContainer">
									<div className= "col-md-12" style={{justifyContent: "center" ,display: "flex",marginTop: "-50px"}}> 
										<Button
										variant="outlined"
										type="submit"
										className="next-button"
										onClick={() => {}}
									>{this.templateContent.backToHome}
									</Button>
									</div>
									</Row>
								</div>:
									<Row className="mainDivContainer appeal-div-container"> {steps[stepIndex].sections && steps[stepIndex].sections.length > 0 && steps[stepIndex].sections[0].fields.length > 0 && (steps[stepIndex].sections[0].fields[0].introductionPage === true || steps[stepIndex].sections[0].fields[0].isWhatsNextPage === true) || steps[stepIndex].module && steps[stepIndex].module.value && steps[stepIndex].module.value === "application-summary" ? null:(<div className="col-md-5 appeal-hide-div"  style={{textAlign: "left"}}>
									
									{this.state.showDate && ApealWizardProviderInstance.state.showDate ? <div className="lastSavedText"><b>{this.templateContent.lastSaved} {':'} {this.state.currentDate}</b>  </div> : null}
									</div>)}
									{
													steps[stepIndex].sections && steps[stepIndex].sections.length > 0 && steps[stepIndex].sections[0].fields.length > 0 && steps[stepIndex].sections[0].fields[0].isWhatsNextPage === true ? null:
                        (<div className={steps[stepIndex].name === 'submitApplication' ? 'col-md-4' : 'col-md-5'} style={{textAlign: "right"}}>
									<Button
										variant="outlined"
										type="submit"
										disabled = {JSONSteps.isSubmitted && steps[stepIndex].name === 'submitApplication' }
										className={steps[stepIndex].sections && 
											steps[stepIndex].sections.length > 0 && 
											steps[stepIndex].sections[0].fields.length > 0 && 
                      steps[stepIndex].sections[0].fields[0].introductionPage === true ? "intro-back" : "back-button appeal-back-btn" }
                    onClick={() => this.goBack(stepIndex)}
                    
									>{this.templateContent.backBtn}
									</Button>
								</div>)
									}
								{
									steps[stepIndex].sections && steps[stepIndex].sections.length > 0 && steps[stepIndex].sections[0].fields.length > 0 && steps[stepIndex].sections[0].fields[0].isWhatsNextPage === true ? null:
									(
									<div className={steps[stepIndex].sections && 
									steps[stepIndex].sections.length > 0 && 
									steps[stepIndex].sections[0].fields.length > 0 && 
									steps[stepIndex].sections[0].fields[0].introductionPage === true? 'col-md-6' : 
									steps[stepIndex].name === 'submitApplication' ? 'col-md-3' : 'col-md-2'}>
									<Button
										variant="contained"
										type="submit"
										disabled = {(JSONSteps.isSubmitted && steps[stepIndex].name === 'submitApplication') || (steps[stepIndex].name === 'summary' && !Storage.getItem("trackingId")) }
										className={steps[stepIndex].sections && 
											steps[stepIndex].sections.length > 0 && 
											steps[stepIndex].sections[0].fields.length > 0 && 
											steps[stepIndex].sections[0].fields[0].introductionPage === true ? "intro-next" : "next-button appeal-next-btn"}
										onClick={() => steps[stepIndex].name === 'submitApplication' ? this.snapStepSubmit(stepIndex, true) : this.goForward(stepIndex)}
									>
										{steps[stepIndex].name === 'submitApplication' ? this.templateContent.submitBtn : this.templateContent.nextBtn}
									</Button>
								</div>)
							} 
							
									</Row>}</div>
  							</div>
  						</Col>
  					</FormSection>
  				</div>
  			</form>
  			<Footer {...getFooterLangJson()} />
        
  			<CustomModal
  				paragraph=""
          //title={this.templateContent.modalTitle}
          iconDetails = {{
            url: !this.state.isSubmitSuccess ? '/src/resources/images/error_icon_lg.png' : '/src/resources/images/success_icon.png'
          }}
          id ="appealsuccesspopup"
          title={!this.state.isSubmitSuccess ? this.templateContent.saveFail : this.templateContent.modalTitle}
  				onHide={() => {
  					this.onToggleModal();
  				}}
  				onModalButtonClick={() => {
  					this.onToggleModal(this.state.reSubmit );
  				}}
  				primaryButton= {{
  					id: '',
  					href: '#',
  					text: this.templateContent.btnText,
  					target: '_blank'
  				}}
  				show={this.state.isSubmitSuccess}
  				secondaryButton={null}
  				closeLink={{
  					image_url: '/src/resources/images/modal_close.png',
  					altText: 'close',
  					title: ''
  				}}
  			/>
  			<CustomModal
  				paragraph={this.templateContent.dataLoseMsg}
  				title={this.templateContent.dataLoseTitle}
  				onHide={() => {
  					this.onToggleDataConfirmCloseModal();
  				}}
  				onModalButtonClick={() => {
  					this.onToggleDataConfirmModal();
  				}}
  				primaryButton= {{
  					id: '',
  					href: '#',
  					text: this.templateContent.removeMemOk,
  					target: '_blank'
  				}}
  				show={this.state.dataEditConfirm}
					secondaryButton={{
						id: '',
						href: '#',
						text: this.templateContent.removeMemCancel,
						target: '_blank'
					}}
					onSecondaryButtonClick={() => {
						this.onToggleDataConfirmCloseModal();
					}}
  				closeLink={{
  					image_url: '/src/resources/images/modal_close.png',
  					altText: 'close',
  					title: ''
  				}}
  			/>
				<CustomModal
  				paragraph=""
  				title={this.templateContent.incompleteModTitle}
  				onHide={() => {
  					this.onToggleDataSubmitCloseModal();
  				}}
  				onModalButtonClick={() => {
  					this.onToggleDataSubmitCloseModal();
  				}}
  				primaryButton= {{
  					id: '',
  					href: '#',
  					text: this.templateContent.removeMemOk,
  					target: '_blank'
  				}}
  				show={ApealWizardProviderInstance.state ? ApealWizardProviderInstance.state.submitInfo:""}
					secondaryButton={null}
  				closeLink={{
  					image_url: '/src/resources/images/modal_close.png',
  					altText: 'close',
  					title: ''
  				}}
  			/>
			
        {this.state.showSurveyModal
            ? this.renderSurveyModal(
                this.state.showSurveyModal
              )
            : ""}
      </div>
    );
  }
}


const AppealPageTemplateForm = reduxForm({
  form: "wizard",
  destroyOnUnmount: false,
  validate
})(PageTemplate);

export default withStyles(styles)(AppealPageTemplateForm);
