import React, { useState, useEffect } from 'react';
import { withRouter } from 'react-router-dom';
import { Row, Button } from 'react-bootstrap';
import PlanProviderTableComponent from '../dashboardPlanProvider/planProviderTableComponent';
import CustomModal from '../modal/customModal';
import  './planProviderReviewComponent.css';
import { useDispatch,useSelector } from 'react-redux';
const PlanProviderReviewComponent = (props) => {

  const {lastStep, currentStep, submitDataStatus, nextStepVal} = props;
  const [openModal, setOpenModal] = useState(false);
  const planProviderSelectedData = useSelector(state => state.planProviderReducer.benefitsForPlanAndProviderSelection);

  const renderTableData = () => {
    let tableResult = props.approvedHealthCareData && props.approvedHealthCareData.benefitsForPlanAndProviderSelection;
    let tableContent = props.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen.content && props.reviewChangeScreen.reviewChangeScreen.content.table
    let tableHeaderData = tableContent && tableContent.headers;
    let benefitHeading = props.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen.content && props.reviewChangeScreen.reviewChangeScreen.content.sectionHeader;
    let isSelectableColumnRow = tableContent && tableContent.isSelectableColumnRow;
    let planStatus = props.reviewChangeScreen && props.reviewChangeScreen.planStatus;
    //props.healthcareBenefitsData
    return (
      <PlanProviderTableComponent result={tableResult} benefitHeading={benefitHeading} tableHeaderData={tableHeaderData} isSelectableColumnRow={isSelectableColumnRow} planStatus={planStatus} handleStep={props.handleStep} />
    );
  };

  const submitBenefitPlanProvider = () => {
    submitDataStatus();
  }
/* istanbul ignore next */
  const backToStep = (fromStep,backStep,nextStepVa) => {
        
      if(backStep ===2 ) {
          props.handleStep(2,1,3);
      } else if(backStep === 1 ){
          props.handleStep(1,2,3);
      } else if(backStep === 0){
        props.handleStep(0,0,0);
      }
    
  }
  /* istanbul ignore next */
  const renderModal = (modalJsonData) => {
		return (
        <CustomModal
					size="md"
					title={modalJsonData && modalJsonData.modalTitle}
          show={openModal}
          id ="customPlanAndProviderPopup"
					onHide={() => setOpenModal(false)}
					onModalButtonClick={() => submitBenefitPlanProvider() }
					alignButtonsVertically={false}
					primaryButtonWidth={false}
					primaryButton={{
						id: '',
						href: '#',
						text: modalJsonData && modalJsonData.btnOkText,
						target: '_blank'
					}}
					secondaryButton={{
						id: '',
						href: '#',
						text: modalJsonData && modalJsonData.btnCancelText,
						target: '_blank'
					}}
					onSecondaryButtonClick={() => setOpenModal(false)}
					iconInBody={true}
					paragraph={modalJsonData && modalJsonData.modalParagraph}
					customSecondaryButton={true}
					closeLink={{
						image_url: '/src/resources/images/modal_close.png',
						altText: modalJsonData && modalJsonData.btnCancelText,
						title: ''
					}} 
          className= "custom-confirm-message-planProvider" />
		);
  };
  /* istanbul ignore next */
  const submitData = () => {
    setOpenModal(true);
  }
  const disablSubmit = () =>{
    return planProviderSelectedData.length===0 ? true: false;
  }
  return (
    <div className='review-change-warpper'>
      <div className='review-change-container plan-provider-container' id='printTable' >
        <div className='disclosure-container d-flex justify-content-center my-4'>
          <p className='mb-0 '>{props.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen.content && props.reviewChangeScreen.reviewChangeScreen.content.disclosureText && props.reviewChangeScreen.reviewChangeScreen.content.disclosureText.text}</p>
        </div>
        <div className='d-flex justify-content-start mb-4 mt-5 section-data '>
          <p>{props.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen.content && props.reviewChangeScreen.reviewChangeScreen.content.messagetext}
          </p>
        </div>
        {renderTableData()}
        <div className="mb-3 row justify-content-end review-page-btn">
          <Button className='btn-outline-dark small px-3 py-1 mr-1 ripple back-btn provider-next-btn ' onClick={/* istanbul ignore next */() => backToStep(currentStep,lastStep,nextStepVal)}>
            {props.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen.content && props.reviewChangeScreen.reviewChangeScreen.content.reviewButtons && props.reviewChangeScreen.reviewChangeScreen.content.reviewButtons.backBtn && props.reviewChangeScreen.reviewChangeScreen.content.reviewButtons.backBtn.btnText }
          </Button>
          <Button disabled={disablSubmit()} className='btn-dark small px-3 py-1 ripple next-btn provider-next-btn' onClick={/* istanbul ignore next */() => submitData()}>
          {props.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen && props.reviewChangeScreen.reviewChangeScreen.content && props.reviewChangeScreen.reviewChangeScreen.content.reviewButtons && props.reviewChangeScreen.reviewChangeScreen.content.reviewButtons.submitBtn && props.reviewChangeScreen.reviewChangeScreen.content.reviewButtons.submitBtn.btnText }
          </Button>
        </div>
      </div>
      { openModal && renderModal(props.reviewChangeScreen && props.reviewChangeScreen.confirmationModal)}
    </div >
  );

}
export default PlanProviderReviewComponent