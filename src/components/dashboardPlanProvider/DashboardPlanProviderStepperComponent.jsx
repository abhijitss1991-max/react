import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import DashboardPlanProviderContent from '../../containers/planandprovider/DashboardPlanProviderContent';
import PlanSelectionContent from '../../containers/planSelection/PlanSelectionContent';
import SelectProviderContainer from '../../containers/selectProvider/selectProviderContainer';
import PlanProviderReviewContainer from '../../containers/planProviderReviewContainer/planProviderReviewContainer';
import {storeCurrentTabIds} from '../../actions/planProviderDashboard/planProviderDashboardAction';
import {  useSelector, useDispatch } from "react-redux";

const useStyles = makeStyles((theme) => ({
  root: {
    width: '100%',
  },
  button: {
    marginRight: theme.spacing(1),
  },
  completed: {
    display: 'inline-block',
  },
  instructions: {
    marginTop: theme.spacing(1),
    marginBottom: theme.spacing(1),
  },
}));

function getSteps() {
  return ['DashboardPlanProviderContent', 'PlanSelectionContent', 'SelectProviderContainer', 'PlanProviderReviewContainer'];
}

export default function DashboardPlanProviderStepperComponent(props) {
  const storeCurrentTabId = useSelector(state => state.planProviderReducer.storeCurrentTabIds);
  const classes = useStyles();
  let activeStepVal = 0; let lastStepVal = 0; let nextStepVal = 0;
  if(storeCurrentTabId !== undefined && storeCurrentTabId.length !== 0){
    activeStepVal = storeCurrentTabId[0];
    lastStepVal = storeCurrentTabId[1];
    nextStepVal = storeCurrentTabId[2];
  }  
  const [activeStep, setActiveStep] = React.useState(activeStepVal);
  const [lastStep, setLastStep] = React.useState(lastStepVal);
  const [completed, setCompleted] = React.useState({});
  const [nextStep, setNextStep] = React.useState(nextStepVal);
  const steps = getSteps();
  const dispatch = useDispatch();

  function getStepContent(step) {
    switch (step) {
      case 0:
        return (<DashboardPlanProviderContent  handleStep={setActiveStepFromComponent} />);
      case 1:
        return (<PlanSelectionContent  handleStep={setActiveStepFromComponent} currentStep={activeStep} lastStep={lastStep} nextStepVal ={nextStep}  />);
      case 2:
        return (<SelectProviderContainer handleStep={setActiveStepFromComponent} currentStep={activeStep} lastStep={lastStep} nextStepVal ={nextStep}  />);
      case 3:
        return (<PlanProviderReviewContainer handleStep={setActiveStepFromComponent} currentStep={activeStep} lastStep={lastStep} nextStepVal ={nextStep}   /> )
      default:
        return (<DashboardPlanProviderContent handleStep={setActiveStepFromComponent} />);
    }
   
  }

  const setActiveStepFromComponent = (step, previousStep, nextStep) => {

      //dispatch (storeCurrentTabIds([step, previousStep, nextStep]));
    
    dispatch (storeCurrentTabIds( [step, previousStep, nextStep]));
  
    
    setActiveStep(step);
    setLastStep(previousStep);
    setNextStep(nextStep);
    
  }
  const totalSteps = () => {
    return steps.length;
  };

  const completedSteps = () => {
    return Object.keys(completed).length;
  };

  const isLastStep = () => {
    return activeStep === totalSteps() - 1;
  };

  const allStepsCompleted = () => {
    return completedSteps() === totalSteps();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  return (
    <div className={classes.root}>
        <Typography  component='div' className={classes.instructions}>{
          getStepContent(activeStep)
        }</Typography>
    </div>
  );
}