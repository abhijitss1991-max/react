import React, { Component } from 'react';
import { FormSection, reduxForm } from 'redux-form';
import PropTypes from 'prop-types';
import { Row, Col } from 'react-bootstrap';
import Button from '@material-ui/core/Button';
import FormGenerator from './formGenerator';
import CustomModal from '../../components/modal/customModal';
import Footer from '../../components/footer/footer';
import { getIcon } from '../../assets/icons/Icon';
import {getFooterLangJson} from './moduleLevelJSONs/footerJSON';
import Survey from '../../components/Survey/Survey';
import Divider from '@material-ui/core/Divider';
import Drawer from '@material-ui/core/Drawer';
import Hidden from '@material-ui/core/Hidden';
import IconButton from '@material-ui/core/IconButton';
import { withStyles } from '@material-ui/core/styles';
import {getLangCdTxtJson,moduleList} from './moduleLevelJSONs/pageTemplateJson';
import {submitApplicationSave} from '../../actions/submitApplication/submitApplicationService';
import { save } from "../../actions/meMyHousehold/meMyHouseholdService";
import Storage from '../../utils/storage';
import { WizardProviderInstance } from '../../containers/wizard/contextProvider';
import {voterRegistrationSaveService} from '../../actions/voterRegistration/voterRegistrationSaveService';
import JSONSteps from "./jsonSteps"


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
			snapPopup:false,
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
      isSubmitSuccess:true,
      error: null,
      showSurveyModal:false,
      surveySwitchOff:true
		};
    const self =this;
	}

  onToggleModal = resubmit => {
  	this.setState({ showAppUpdateStatus:false,isSubmitSuccess:true,reSubmit:false},()=>{
			if(resubmit) this.goForward(this.submitIndex,true);
    });
    WizardProviderInstance.setState({isSaveSuccess:false})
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

    if (currIndex > 0) index = currIndex - 1;
    else index = 0;
		this.showDate(false)
  	this.goToStep(index)();	
	};

	voterPopup = (stepIndex) => {
	let obj = {};   
	var count = 0;
	var step = this.props.steps[stepIndex];
	count = this.getValidation(step,count,this.props.steps, obj, stepIndex)
	if (count === 0) {
		let areYouRegistered,registerAtThisTime;
		step.sections.forEach(section=>{
			section.fields.forEach(field=>{
				if(field.name==="areYouRegistered"){
					areYouRegistered=field.currentValue
				}
				if(field.name==="registerAtThisTime"){
					registerAtThisTime=field.currentValue
				}
			})
		})
		let authToken = Storage.getItem('token');
    let consumerAccountId = Storage.getItem('consumerAccountId');
    let userId = Storage.getItem('userId');
		voterRegistrationSaveService(areYouRegistered, registerAtThisTime, authToken, consumerAccountId, userId)
			.then(res => {
				this.state.surveySwitchOff
					? this.setState({ showSurveyModal: true })
					: this.props.history.push("/user/dashboard");
				//this.props.history.push("/user/dashboard")
			})
			.catch(e => {
				this.setState({ error: e });
			});
	}
  	//debugger;
  	// this.setState({voterRegPopup: true})
  };
  //test
  // testmodal = () => {
  //   this.state.surveySwitchOff ? this.setState({showSurveyModal: true}) : null
  // }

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
          this.props.history.push("/user/dashboard")
					return false;
				}
			}
		);
	};

	renderSurveyModal = modalState => {
		return (Storage.getItem('retrievalType') == "ReportAChange") ? (
			<Survey
				showSurveyModal={modalState}
				screenName="reportchange"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
    ) : Storage.getItem('retrievalType') == "Renew" ? 
    <Survey
				showSurveyModal={modalState}
				screenName="renewal"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
      /> 
    :(
			<Survey
				showSurveyModal={modalState}
				screenName="voterRegistration"
				showPromptModal={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		)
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
		scount = this.getSubFieldValidation(step,scount,this.props.steps,{},stepIndex)
    let modindex = this.steps.findIndex(m=>m.module && m.module.value===module)
		this.setState({modIndex:modindex})
		let isModified= false;
			let isModifiedData = this.steps.filter((s, i) => s.modified===true);
			if(isModifiedData && isModifiedData.length>0){
				isModified=true
			}
  	if(!WizardProviderInstance.state.isSaved && isModified){		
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
						WizardProviderInstance.setState({currentModule: module})
						return this.goToStep(index,false,true,"",true,true)();
					}	
				}else{
					this.props.history.push("/user/"+module);
						WizardProviderInstance.setState({currentModule: module})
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
		scount = this.getSubFieldValidation(step,scount,this.props.steps,{},stepIndex)
    let modindex = this.steps.findIndex(m=>m.module && m.module.value===module)
		this.setState({modIndex:modindex})
		let isModified= false;
			let isModifiedData = this.steps.filter((s, i) => s.modified===true);
			if(isModifiedData && isModifiedData.length>0){
				isModified=true
			}
  	if(!WizardProviderInstance.state.isSaved && isModified){		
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
						WizardProviderInstance.setState({currentModule: module})
						return this.goToStep(index,false,true,"",true,true)();
					}	
				}else{
				//	this.props.history.push("/user/"+module);
						WizardProviderInstance.setState({currentModule: module})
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
		WizardProviderInstance.setState({modIndex:this.state.modIndex})
		this.props.appSummaryAPIService(true,this.state.modIndex); 
		this.setState({dataEditConfirm:false}); 
	}
	onToggleDataSubmitCloseModal = () =>{
		WizardProviderInstance.setState({submitInfo:false})
	}

  handleDrawerToggle = mobileOpen => {
    this.setState({ mobileOpen: !mobileOpen });
  };

  onShowVideo = (e,stepName) => {
  	e.preventDefault();
    // Below line to fetch Module name for App-Insight
    let module = this.steps.filter(s=>s.module && s.module.value===WizardProviderInstance.state.currentModule);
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

			// if (stepName.toLowerCase() === 'submitapplication') {
			// 	videoAndHelpTextArr = templateContent.submitTextHeader;
			// }else if (stepName.toLowerCase() === 'whatsnextpage') {
			// 	videoAndHelpTextArr = templateContent.whatsNextTextHeader;
			// }else if (stepName.toLowerCase() === 'voterregistrationfrontpage') {
			// 	videoAndHelpTextArr = templateContent.voterTextHeader;
			// }else{
				let module = this.steps.filter(s=>s.module && s.module.value===WizardProviderInstance.state.currentModule);
				if(module && module.length>0){
					let currMod = [templateContent.descheader,{
            value:module[0].module.value,
						text:templateContent.desscHelp+module[0].module.name,
						description:templateContent.desscHelp+module[0].module.name
					}]
					videoAndHelpTextArr = currMod
				}else{
					videoAndHelpTextArr = templateContent.descriptionTextHeader;
				}
			
			// }
		return videoAndHelpTextArr;
	}

  renderDashboardHeaderLinks = (stepName) => {
		let getVideoAndHelpText = this.videoAndHelpText(stepName);
  	for (let i=0;i<getVideoAndHelpText.length;i++) {
  		this.props.content.dashboardHeaderLinks[i].text = getVideoAndHelpText[i].text;
      this.props.content.dashboardHeaderLinks[i].value = getVideoAndHelpText[i].value;
  	}
  	return this.props.content.dashboardHeaderLinks.map((item, i) => {
  		return (
  			<React.Fragment key={`dashboard-header-link-${item.id}-${i}`}>
  				{item.show ? (
  					<div
  						className="dashboard-header-link">
  						{ item.href !== '/src/resources/videos/instruction_video.mp4' &&
                <a
                  href={location.protocol + "//" + location.host +"/consumer/help?searchText="+item.value}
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
                  <CustomModal
                    paragraph=""
                    title=""
                    url={item.href}
                    autoPlay={false}
                    muted={true}
                    onHide={/* istanbul ignore next */ e => this.onHideVideo(e)}
                    onModalButtonClick={() => {}}
                    show={this.state.showVideo}
                    primaryButton={null}
                    secondaryButton={null}
                    closeLink={{
                      image_url: "/src/resources/images/modal_close.png",
                      altText: "close",
                      title: ""
                    }}
                  />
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
    submitApplicationSave(obj).then(
      res => {
        this.submitIndex = stepIndex
        if(res && !res.sucess && res.statusCode===409){
          JSONSteps.isSubmitted = true
          this.setState({reSubmit:true})
        }
        else if(res.success){
          if(!isCompleteApp){
            this.setState({snapPopup:true});
            if(res.data.trackingId){
              Storage.setItem('trackingId',res.data.trackingId)
            }							
          }else{
            JSONSteps.isSubmitted = true;
            //after submitting the application clearing modified varaible
            steps.filter(s=>s.modified=false)
            steps.filter(s=>s.modifiedInReportChange=false)
            WizardProviderInstance.setState({submitCompleted:true,steps:steps},()=>{
            this.goForward(stepIndex,true,isCompleteApp);
            })
          }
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
    let snapStatus = WizardProviderInstance.state.esnapSubmit;
    if(count===0){
			this.setState({reSubmit:false,isSubmitSuccess:true})
      let eSnapSubmitVal = isCompleteApp ? false : true;
      WizardProviderInstance.setState({esnapSubmit:eSnapSubmitVal,isCompleteApp:isCompleteApp,submitCompleted:false},()=>{
         //calling here due to updating the snap and disabling fields     
        obj=this.formingServerJSON(this.props.steps,obj,stepIndex,'','','','',isCompleteApp);
        obj.authToken = Storage.getItem('token')
        obj.consumerAccountId = Storage.getItem('consumerAccountId')
        obj.userId = Storage.getItem('userId')
        obj.trackingId = Storage.getItem('trackingId')
				if(isCompleteApp){
          obj.esnapSubmit = false
          // removing esnap data while submitting if snap is not submitted
          if(!snapStatus){
          obj.expeditedSnapProgram = "NO";
          obj.expeditedSnapAppInfo = null
          }          
        }        
        if(!obj.trackingId){
          save(obj).then(res=>{
            if(res && res.success){
              obj.trackingId = Storage.getItem('trackingId');
              this.submitApplication(obj,isCompleteApp,stepIndex,steps)
            }
          })
        }else{
          this.submitApplication(obj,isCompleteApp,stepIndex,steps);
        }         
      });     
    }else{
			if(isCompleteApp){
				window.scrollTo(0, 0);
			}
		}
  }
  onToggleSnapModal = (e) =>{
  	this.setState({snapPopup:false,snapSubmit:true});
  	this.updateSnap();
  	if ( this.props.stepIndex < this.props.steps.length-1) {
  		this.goToStep(this.props.stepIndex+1)();}
	}
	//voter reg pop up on toggle
	// onToggleVoterRegModal = (e) =>{
  // 	this.setState({voterRegPopup:false,backToHome:true});
  // 	}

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
      updateSnap,
      getValidation,
      getSubFieldValidation,
      setSnapSubmit
    } = this.props;
    //debugger;
    this.templateContent = getLangCdTxtJson();
    this.goToStep = goToStep;
    this.steps = steps;
    this.formingServerJSON = formingServerJSON;
    this.updateSnap = updateSnap;
    this.getValidation = getValidation;
    this.setSnapSubmit = setSnapSubmit;
    this.getSubFieldValidation = getSubFieldValidation;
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
        >
          {/* <button className="openLeftMenu"
            onClick={() => openLeftMenu(this.state.openLeftMenu)}
          >
            {rightChevron}	
          </button> */}
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={e => this.handleDrawerToggle(this.state.mobileOpen)}
            className={classes.menuButton + " leftMenuButton"}
          >
            {/* <MenuIcon /> */}
            <img
              src="/src/assets/images/left_arrow_icon.png"
              alt="Sidebar Application Progress"
            />
          </IconButton>
          <div style={{ display: "flex" }}>
            <nav className={classes.drawer} aria-label="mailbox folders">
              {/* The implementation can be swapped with js to avoid SEO duplication of links. */}

              <Hidden mdUp implementation="css">
                <Drawer
                  container={container}
                  variant="temporary"
                  //anchor={theme.direction === 'rtl' ? 'right' : 'left'}
                  open={this.state.mobileOpen}
                  onClose={e => this.handleDrawerToggle(this.state.mobileOpen)}
                  classes={{
                    paper: classes.drawerPaper
                  }}
                  ModalProps={{
                    keepMounted: true // Better open performance on mobile.
                  }}
                >
                  {drawer}
                </Drawer>
              </Hidden>
              <Hidden smDown implementation="css">
                <Drawer
                  classes={{
                    paper: classes.drawerPaper
                  }}
                  variant="permanent"
                  open
                >
                  {drawer}
                </Drawer>
              </Hidden>
              {/* <Hidden mdDown implementation="css">
  							<Drawer
  								classes={{
  									paper: classes.drawerPaper
  								}}
  								variant="permanent"
  								open
  							>
  								{drawer}
  							</Drawer>
  						</Hidden> */}
            </nav>

            <FormSection name={stepName} component="div">
              <Col
                style={{
                  backgroundColor: "#f4f4f4",
                  padding: "20px 20px 35px 20px",
                  flex: 16
                }}
              >
                <div
                  className={`dashboard-container
    ${this.props.config.theme || "theme-background-light-grey"}`}
                  id={this.props.config.id || "dashboard"}
                >
                  {this.props.content.dashboardHeaderLinks &&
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
                <div className="container-fluid wrapper-1">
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
                  <FormGenerator />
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
                          WizardProviderInstance.state.esnapSubmit
                        }
                        className={
                          steps[stepIndex].ProgramType &&
                          steps[stepIndex].ProgramType === "snap" &&
                          WizardProviderInstance.state.esnapSubmit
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
									<div className= "col-md-12 voter-registration" style={{justifyContent: "center" ,display: "flex",marginTop: "-50px"}}> 
										<Button
										variant="outlined"
										type="submit"
										className="next-button"
										onClick={() => this.voterPopup(stepIndex)}
									>{this.templateContent.backToHome}
									</Button>
									</div>
									</Row>
								</div>:
									<Row className="mainDivContainer"> {steps[stepIndex].sections && steps[stepIndex].sections.length > 0 && steps[stepIndex].sections[0].fields.length > 0 && (steps[stepIndex].sections[0].fields[0].introductionPage === true || steps[stepIndex].sections[0].fields[0].isWhatsNextPage === true) || steps[stepIndex].module && steps[stepIndex].module.value && steps[stepIndex].module.value === "application-summary" ? null:(<div className="col-md-5"  style={{textAlign: "left"}}>
										<Button
											variant="outlined"
											disabled = {steps[stepIndex].ProgramType && steps[stepIndex].ProgramType === "snap" &&  WizardProviderInstance.state.esnapSubmit }
											className={steps[stepIndex].ProgramType && steps[stepIndex].ProgramType === "snap" &&  WizardProviderInstance.state.esnapSubmit ? "disabledButton saveAsDraft" :"saveAsDraft"}
											type="submit"
											onClick={() => { this.showDate(true);saveasDraft();}}
										> 
										{this.templateContent.saveAsDraft}
									</Button>
									{this.state.showDate && WizardProviderInstance.state.showDate ? <div className="lastSavedText"><b>{this.templateContent.lastSaved} {':'} {this.state.currentDate}</b>  </div> : null}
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
											steps[stepIndex].sections[0].fields[0].introductionPage === true ? "intro-back" : "back-button" }
										onClick={() => this.goBack(stepIndex)}
									>{this.templateContent.back}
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
											steps[stepIndex].sections[0].fields[0].introductionPage === true ? "intro-next" : "next-button"}
										onClick={() => steps[stepIndex].name === 'submitApplication' ? this.snapStepSubmit(stepIndex, true) : this.goForward(stepIndex)}
									>
										{steps[stepIndex].name === 'submitApplication' ? this.templateContent.submitAppBtn : this.templateContent.next}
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
  				title={this.state.reSubmit ? this.templateContent.reSubmitMsg : !this.state.isSubmitSuccess ? this.templateContent.saveFail : this.templateContent.applicationData}
  				onHide={() => {
  					this.onToggleModal();
  				}}
  				onModalButtonClick={() => {
  					this.onToggleModal(this.state.reSubmit );
  				}}
  				primaryButton= {{
  					id: '',
  					href: '#',
  					text: this.templateContent.understand,
  					target: '_blank'
  				}}
  				show={this.state.showAppUpdateStatus && WizardProviderInstance.state.isSaveSuccess || this.state.reSubmit || !this.state.isSubmitSuccess}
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
  				show={WizardProviderInstance.state.submitInfo}
					secondaryButton={null}
  				closeLink={{
  					image_url: '/src/resources/images/modal_close.png',
  					altText: 'close',
  					title: ''
  				}}
  			/>
				<CustomModal
  				paragraph=""
  				title={this.templateContent.snapModalData}
  				onHide={() => {
  					this.onToggleSnapModal();
  				}}
  				onModalButtonClick={() => {
  					this.onToggleSnapModal();
  				}}
  				primaryButton= {{
  					id: '',
  					href: '#',
  					text: this.templateContent.understand,
  					target: '_blank'
  				}}
  				show={this.state.snapPopup}
  				secondaryButton={null}
  				closeLink={{
  					image_url: '/src/resources/images/modal_close.png',
  					altText: 'close',
  					title: ''
  				}}
  			/>
				{/* voter pop up */}
				{/* <CustomModal
  				paragraph={this.templateContent.voterRadio}
  				title={this.templateContent.voterRegModalData}
  					onModalButtonClick={() => {
  					this.voterClosePopup();
					}}
					onHide={() => {
						this.voterClosePopup();
						// window.location.href="/consumer/user/dashboard"
  				}}
  				primaryButton= {{
  					id: '',
  					href: '/consumer/user/dashboard',
  					text: this.templateContent.voterSubmit,
  					target: ''
  				}}
  				show={this.state.voterRegPopup}
  				secondaryButton={null}
  				closeLink={{
						// href: '/consumer/user/dashboard',
  					image_url: '/src/resources/images/modal_close.png',
  					altText: 'close',
  					title: ''
  				}}
        /> */}
        {this.state.showSurveyModal
            ? this.renderSurveyModal(
                this.state.showSurveyModal
              )
            : ""}
      </div>
    );
  }
}

PageTemplate.propTypes = {
  handleSubmit: PropTypes.func.isRequired,
  isShown: PropTypes.bool.isRequired,
  stepName: PropTypes.string.isRequired,
  classes: PropTypes.object.isRequired,
};
PageTemplate.defaultProps = {
  config: {
    id: "dashboard",
    align: "center",
    theme: "theme-background-light-grey"
  },
  content: {
    dashboardHeaderLinks: [
      {
        id: "1",
        text: "PH - Application Walkthrough",
        href: "/src/resources/videos/instruction_video.mp4",
        target: "_blank",
        iconDetails: {
          url: "/src/resources/images/application_workthrough.png",
          altText: "PH-Application Walkthrough"
        },
        show: true
      },
      {
        id: "2",
        text: "Help - Dashboard",
        href:
          "https://gateway.ga.gov/access/accessController?PAGE_ACTION=LoadMyAccessHelp&CURRENT_PAGE_ID=AGHME&POP_UP=Y",
        target: "_blank",
        iconDetails: {
          url: "/src/resources/images/help_dashboard.png",
          altText: "Help - Dashboard"
        },
        show: true
      }
    ]
  }
};

const PageTemplateForm = reduxForm({
  form: "wizard",
  destroyOnUnmount: false,
  validate
})(PageTemplate);

export default withStyles(styles)(PageTemplateForm);
