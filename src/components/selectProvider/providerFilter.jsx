
import React from 'react';
import {
	Row, Col, Button, Form, Card, Container, Accordion
} from 'react-bootstrap';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import * as types from '../../constants/inputTypes';
import CustomModal from '../modal/customModal';
import FormInput from '../materialUI/formInput/formInput';
import FormSelect from '../materialUI/formSelect/formSelect';
import FormCheckbox from '../materialUI/formCheckbox/formCheckbox'
import FormDatePicker from '../materialUI/formDatePicker/formDatePicker';
import { withRouter } from 'react-router-dom';
import Storage from '../../utils/storage';
import { Checkbox } from '@material-ui/core';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import DataNotFound from '../dashboardMyBenefitsComponent/dataNotFound';

const providerFilter = (props) => {
	
	const {

		selectProvider,
		createProviderSearch,
		formDataSet,
		handleChange,
		message

	} = props;

	let defaultLangId = Storage.getItem('defaultLangCode');
	defaultLangId = defaultLangId ? defaultLangId : 'en';

	const htmlToReactParser = new htmlToReact.Parser();
	/* istanbul ignore next */
	const enterKeyChanges=(event, filedName)=>{
		//var code = event.keyCode || event.which;
	if(event.key === "Enter") { 
		filedName === "clear"?props.clearSearchData():props.getSelectedProviderData();
    } 

	}
	const getFormFields = (field, index) => {
		switch (field.fieldType.toUpperCase()) {
			case types.INPUT:

				return (
					<>			
					<Form.Group
						key={index}
						as={Col}
						className={Storage.getItem('defaultLangCode') === "es" && (field && field.fieldLabel === "Proporcione la dirección o el código postal" )? `input-root col-md-6 col-lg-4 col-12  primary-fields provider-search-btn provider-filter-select-label provider-filter-select-label-es`:`input-root col-md-6 col-lg-4 col-12  primary-fields provider-search-btn provider-filter-select-label`}
					>
						<FormInput
							field={field}
							formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : ""}
							handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}

						/>
					</Form.Group>
					</>
				);

			case types.SELECT:
				
				return (
					<Form.Group
						key={index}
						as={Col}
						// className={`input-root col-sm-12  col-md-6 col-lg-4 col-12 primary-fields provider-search-btn ${field.className ? field.className : ''}`}
						className={`input-root  col-md-6 col-lg-4 col-12 primary-fields provider-search-btn provider-filter-select-label  `}
					>
						<FormSelect
							
							field={field}
							formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : ""}
							handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}
						/>
					</Form.Group>
				);
				/* istanbul ignore next */
			case types.PARAGRAPH:
				return (
					<Form.Group
						key={index}
						as={Col}
						md={12}
						className={`text-md-${field.textAlign} text-center p-root ${field.className ? field.className : ''}`}
					>
						<Form.Label>
							{htmlToReactParser.parse(field.defaultValue)}
						</Form.Label>
					</Form.Group>
				);
			case types.BUTTON:
				
				return (
					<Form.Group
						key={index}
						as={Col}
						className={`input-root col-md-2 col-12 primary-fields provider-search-btn provider-custome-button`}
					>
						<Button
							type="button"
							variant="dark"
							className={field.name !== "clear"?"customButton provider-btn":"provider-btn clear-button-class"}
							onMouseDown={field.name === "clear"?/* istanbul ignore next */()=>props.clearSearchData():/* istanbul ignore next */()=>props.getSelectedProviderData()}
							onKeyPress ={/* istanbul ignore next */ ()=>enterKeyChanges(event, field.name)}
							disabled={props.serachBtnDis}>
							{field.fieldLabel}
				</Button>

					</Form.Group>
				);
			case types.HR:
				
				return (
					<hr style={{ width: "100%" }}></hr>
				);
			case types.CHECKBOX:
				return (
					<Form.Group
					key={index}
					as={Col}
					className={'check-label .MuiFormControlLabel-label '}
				>
					<FormCheckbox
						field={field}
						formData={formDataSet && formDataSet[field.name] ? formDataSet[field.name] : ""}
						handleChange={/* istanbul ignore next */(e) => handleChange(e, 0, field)}
						
					/>
				</Form.Group>
				)

			default:
			/* istanbul ignore next */

		}
	};

	return (
		<section className={`'theme-background-light-grey'} py-3  bg-grey`}
		>
		{	props.checkSearchFilter ===false?
		<DataNotFound
		text={message && message.MSG006}
		variant="info"
	/>
			
			: null }
			<Container
				className=" customFormContainer"
				id={''}
			>
				{/* <Prompt
					when={!componentState.isBlocking}
					message={props.handleBlockedNavigation} /> */}
				<Row className=" justify-content-center no-gutters">
					<Col md={{ span: 12 }}>
						<Card className="link-benefits-card-wrap section-style">


							<Form
								className=""
								onSubmit={/* istanbul ignore next */(e) =>
									onClickSubmit(e)}
								noValidate
							>
								<Form.Row>
									{
										selectProvider && selectProvider.content &&
										selectProvider.content.primaryFields.map((elem, index) => getFormFields(elem, index))
									}
									
								</Form.Row>
							</Form>

						</Card>
					</Col>
				</Row>
			</Container>
		
		</section>
	);

};

/* LinkMyBenefitsForm.propTypes = {
	componentState: PropTypes.object.isRequired,
	onSubmitModalButtonClick: PropTypes.func.isRequired,
	handleChange: PropTypes.func.isRequired,
	handleDateChange: PropTypes.func.isRequired,
	handleBlur: PropTypes.func.isRequired,
	onClickSubmit: PropTypes.func.isRequired,
	invalidData: PropTypes.any,
	viewport: PropTypes.string,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	config: PropTypes.shape({
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		]),
		icon: PropTypes.shape({
			url: PropTypes.string,
			alt: PropTypes.string,
			title: PropTypes.string
		}),
		height: PropTypes.oneOf(['short', 'tall']),
		align: PropTypes.oneOf(['right', 'left', 'center'])
	}),
	content: PropTypes.shape({
		headline: PropTypes.shape({
			text: PropTypes.string.isRequired,
			iconDetails: PropTypes.shape({
				url: PropTypes.string,
				altText: PropTypes.string
			})
		}).isRequired,
		formHeaderText: PropTypes.arrayOf(
			PropTypes.shape({
				fieldType: PropTypes.string,
				dataType: PropTypes.string,
				fieldLabel: PropTypes.string,
				placeHolder: PropTypes.string,
				validations: PropTypes.arrayOf(
					PropTypes.shape({
						type: PropTypes.string.isRequired,
						validationRule: PropTypes.string,
						errorMessage: PropTypes.string.isRequired
					})
				),
				defaultValue: PropTypes.string,
				textAlign: PropTypes.string,
				hint: PropTypes.string,
				name: PropTypes.string,
				isRequired: PropTypes.number.isRequired,
				prefix: PropTypes.string,
				suffix: PropTypes.string,
				options: PropTypes.arrayOf(
					PropTypes.shape({
						value: PropTypes
							.string.isRequired,
						title: PropTypes
							.string.isRequired
					})
				),
				minLength: PropTypes.string,
				maxLength: PropTypes.string,
				minValue: PropTypes.string,
				maxValue: PropTypes.string
			})
		),
		primaryFields: PropTypes.arrayOf(
			PropTypes.shape({
				fieldType: PropTypes.string,
				dataType: PropTypes.string,
				fieldLabel: PropTypes.string,
				placeHolder: PropTypes.string,
				validations: PropTypes.arrayOf(
					PropTypes.shape({
						type: PropTypes.string.isRequired,
						validationRule: PropTypes.string,
						errorMessage: PropTypes.string.isRequired
					})
				),
				defaultValue: PropTypes.string,
				textAlign: PropTypes.string,
				hint: PropTypes.string,
				name: PropTypes.string,
				isRequired: PropTypes.number.isRequired,
				prefix: PropTypes.string,
				suffix: PropTypes.string,
				options: PropTypes.arrayOf(
					PropTypes.shape({
						value: PropTypes
							.string.isRequired,
						title: PropTypes
							.string.isRequired
					})
				),
				minLength: PropTypes.string,
				maxLength: PropTypes.string,
				minValue: PropTypes.string,
				maxValue: PropTypes.string
			})
		),
		programTypeSelection: PropTypes.arrayOf(
			PropTypes.shape({
				fieldType: PropTypes.string,
				dataType: PropTypes.string,
				fieldLabel: PropTypes.string,
				placeHolder: PropTypes.string,
				validations: PropTypes.arrayOf(
					PropTypes.shape({
						type: PropTypes.string.isRequired,
						validationRule: PropTypes.string,
						errorMessage: PropTypes.string.isRequired
					})
				),
				defaultValue: PropTypes.string,
				textAlign: PropTypes.string,
				hint: PropTypes.string,
				name: PropTypes.string,
				isRequired: PropTypes.number.isRequired,
				prefix: PropTypes.string,
				suffix: PropTypes.string,
				options: PropTypes.arrayOf(
					PropTypes.shape({
						value: PropTypes
							.string.isRequired,
						title: PropTypes
							.string.isRequired
					})
				),
				minLength: PropTypes.string,
				maxLength: PropTypes.string,
				minValue: PropTypes.string,
				maxValue: PropTypes.string
			})
		),
		contactMethod: PropTypes.shape({
			headline: PropTypes.shape({
				text: PropTypes.string.isRequired
			}),
			fields: PropTypes.arrayOf(
				PropTypes.shape({
					fieldType: PropTypes.string,
					dataType: PropTypes.string,
					fieldLabel: PropTypes.string,
					placeHolder: PropTypes.string,
					validations: PropTypes.arrayOf(
						PropTypes.shape({
							type: PropTypes.string.isRequired,
							validationRule: PropTypes.string,
							errorMessage: PropTypes.string.isRequired
						})
					),
					defaultValue: PropTypes.string,
					textAlign: PropTypes.string,
					hint: PropTypes.string,
					name: PropTypes.string,
					isRequired: PropTypes.number.isRequired,
					prefix: PropTypes.string,
					suffix: PropTypes.string,
					options: PropTypes.arrayOf(
						PropTypes.shape({
							value: PropTypes
								.string.isRequired,
							title: PropTypes
								.string.isRequired
						})
					),
					minLength: PropTypes.string,
					maxLength: PropTypes.string,
					minValue: PropTypes.string,
					maxValue: PropTypes.string
				})
			)
		}),
		userLoginDetails: PropTypes.arrayOf(
			PropTypes.shape({
				fieldType: PropTypes.string,
				dataType: PropTypes.string,
				fieldLabel: PropTypes.string,
				placeHolder: PropTypes.string,
				validations: PropTypes.arrayOf(
					PropTypes.shape({
						type: PropTypes.string.isRequired,
						validationRule: PropTypes.string,
						errorMessage: PropTypes.string.isRequired
					})
				),
				defaultValue: PropTypes.string,
				textAlign: PropTypes.string,
				hint: PropTypes.string,
				name: PropTypes.string,
				isRequired: PropTypes.number.isRequired,
				prefix: PropTypes.string,
				suffix: PropTypes.string,
				options: PropTypes.arrayOf(
					PropTypes.shape({
						value: PropTypes
							.string.isRequired,
						title: PropTypes
							.string.isRequired
					})
				),
				minLength: PropTypes.string,
				maxLength: PropTypes.string,
				minValue: PropTypes.string,
				maxValue: PropTypes.string,
				guidelineInfo: PropTypes.shape({
					config: PropTypes.shape({
						theme: PropTypes.string,
						id: PropTypes.string,
						align: PropTypes.string
					}),
					content: PropTypes.shape({
						id: PropTypes.string,
						title: PropTypes.string.isRequired,
						iconDetails: PropTypes.shape({
							url: PropTypes.string,
							altText: PropTypes.string
						}),
						guidelines: PropTypes.arrayOf(
							PropTypes.string
						)
					})
				})
			})
		),
		securityQuestions: PropTypes.shape({
			headline: PropTypes.shape({
				text: PropTypes.string.isRequired
			}),
			fields: PropTypes.arrayOf(
				PropTypes.shape({
					questionId: PropTypes.string,
					subFields: PropTypes.arrayOf(
						PropTypes.shape({
							fieldType: PropTypes.string,
							dataType: PropTypes.string,
							fieldLabel: PropTypes.string,
							placeHolder: PropTypes.string,
							validations: PropTypes.arrayOf(
								PropTypes.shape({
									type: PropTypes.string.isRequired,
									validationRule: PropTypes.string,
									errorMessage: PropTypes.string.isRequired
								})
							),
							defaultValue: PropTypes.string,
							textAlign: PropTypes.string,
							hint: PropTypes.string,
							name: PropTypes.string,
							isRequired: PropTypes.number.isRequired,
							prefix: PropTypes.string,
							suffix: PropTypes.string,
							options: PropTypes.arrayOf(
								PropTypes.shape({
									value: PropTypes
										.string.isRequired,
									title: PropTypes
										.string.isRequired
								})
							),
							minLength: PropTypes.string,
							maxLength: PropTypes.string,
							minValue: PropTypes.string,
							maxValue: PropTypes.string
						})
					)
				})
			)
		}),

		primaryButton: PropTypes.arrayOf(
			PropTypes.shape({
				id: PropTypes.string,
				name: PropTypes.string,
				href: PropTypes.string,
				text: PropTypes.string.isRequired,
				target: PropTypes.string
			}).isRequired
		),

		modal: PropTypes.arrayOf(
			PropTypes.shape({
				submitModal: PropTypes.shape({
					id: PropTypes.string,
					title: PropTypes.string.isRequired,
					paragraph: PropTypes.string.isRequired,
					primaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(['_self', '_blank', ''])
					}),
					closeLink: PropTypes.shape({
						image_url: PropTypes.string,
						altText: PropTypes.string,
						title: PropTypes.string
					}),
					guidelineInfo: PropTypes.shape({
						config: PropTypes.shape({
							theme: PropTypes.string,
							id: PropTypes.string,
							align: PropTypes.string
						}),
						content: PropTypes.shape({
							id: PropTypes.string,
							title: PropTypes.string.isRequired,
							iconDetails: PropTypes.shape({
								url: PropTypes.string,
								altText: PropTypes.string
							}),
							guidelines: PropTypes.arrayOf(
								PropTypes.string
							)
						})
					})
				})
			})
		)
	}),
	className: PropTypes.string 
};*/

export default providerFilter;
