import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link, withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';
import { FormLabel } from '@material-ui/core';
import htmlToReact from 'html-to-react';

import CustomModal from '../../components/modal/customModal';
import FormInput from '../materialUI/formInput/formInput';

import * as inputTypes from '../../constants/inputTypes';

import './forgotUserIdForm.less';

export class ForgotUserIdForm extends React.Component {
	constructor(props) {
		super(props);
		this.htmlToReactParser = new htmlToReact.Parser();
	}

	getPrimaryField(primaryField, label) {
		const { errors, isInvalid, forgotUserIdFormData } = this.props;
		return primaryField.map((item, i) => {
			switch (item.fieldType.toUpperCase()) {
				case inputTypes.INPUT:
					return (
						<React.Fragment key={i}>
							{label ? <Form.Group
								as={Col}
								className={'input-root'}
								md={12}
							>
								<FormLabel className='label'>
									{label}
								</FormLabel>
							</Form.Group>
								: ''}
							<Form.Group
								as={Col}
								className={'input-root'}
								md={12}
							>
								<FormInput
									field={item}
									fieldError={isInvalid[item.name] ? isInvalid[item.name] : false}
									errorMessage={errors[item.name] ? errors[item.name] : ''}
									formData={forgotUserIdFormData[item.name]}
									handleChange={/* istanbul ignore next */(e) => this.props
										.onHandleChanged(e, item)}
									handleBlur={/* istanbul ignore next */(e) => this.props
										.onHandleBlur(e, this.props.content.pages, this.props.content.questions)}
								/>
							</Form.Group>
						</React.Fragment>
					);
				case inputTypes.IMAGE:
					return (
						<React.Fragment key={i}>
							<Form.Group
								as={Col}
								className={'input-root'}
								md={12}
							>
								<div className='text-center'>
									<img
										src={item.url}
										alt={item.altText}
									/>
								</div>
							</Form.Group>
						</React.Fragment>
					);
				case inputTypes.PARAGRAPH:
					return (
						<Form.Group
							as={Col}
							md={12}
							key={i}
							className={`text-md-${item.textAlign} text-center p-root`}
						>
							<Form.Label>
								{this.htmlToReactParser.parse(item.fieldLabel)}
							</Form.Label>
						</Form.Group>
					);
				default:
					return (null);
			}
		});
	}

	onClickSubmit = (e) => {
		e ? e.preventDefault() : '';
		this.props.onSubmitButtonClicked(
			this.props.content.pages,
			this.props.content.questions
		);
	}


	modalClose = () => {
		if (this.props.show) {
			/* istanbul ignore next */
			this.props.history.push('/login');
		}
		this.props.handleClose();
	}

	renderModal(modal) {
		const modalCst = {};
		modal.forEach(elem => {
			modalCst[Object.keys(elem)[0]] = Object.values(elem)[0];
		});
		if (modal.length) {
			if (this.props.showWrongUserInfo) {
				/* istanbul ignore next */
				return this.renderSelectedModal(
					modalCst.wrongUserInfoModal,
					this.props.showWrongUserInfo
				);
			} else if (this.props.showWrongSecurityQuestionsInfo) {
				/* istanbul ignore next */
				return this.renderSelectedModal(
					modalCst.accountLockedModal,
					this.props.showWrongSecurityQuestionsInfo
				);
			} else if (this.props.show) {
				/* istanbul ignore next */
				return this.renderSelectedModal(
					{
						...modalCst.userRecoveredModal,
						userId: this.props.userId
					},
					this.props.show
				);
			}
		}
		return null;
	}
	/* istanbul ignore next */
	renderSelectedModal(modal, show) {
		return (
			<CustomModal
				{...modal}
				show={show}
				onHide={this.props.handleClose}
				onModalButtonClick={this.props.modalClose} />
		);
	}

	getPrimaryButton(primaryButton) {
		return (
			<Form.Group
				as={Col}
				md={12}
				className="mt-3"
			>
				<Button variant="dark"
					type="submit"
					className="primary-button"
					onClick={/* istanbul ignore next */(e) =>
						this.onClickSubmit(e)}>
					{primaryButton.text.toUpperCase()}
				</Button>
			</Form.Group>
		);
	}

	getBackToLoginLink(backToLoginLink) {
		return (
			<Form.Group
				as={Col}
				md={12}
				className="text-center my-4 link-text"
			>
				<Link className="custom-link" to={backToLoginLink.href}>
					{backToLoginLink.text}</Link>
			</Form.Group>
		);
	}


	render() {
		const {
			className,
			config,
			content
		} = this.props;
		const {
			pages,
			modal
		} = content;

		return (
			<section className={`${config.theme ||
				'theme-background-light-grey'} py-md-5 pt-3 pb-5
			${className || ''}`}
			>
				<Container
					id={config.id || ''}
				>
					<Row className="mb-3 justify-content-center">
						<Col md={{ span: 8 }}>
							<Card className="forgotUserIdForm">
								{pages[this.props.currentPage].
									content.headline.text !== '' &&
									<Card.Header className="forgotUserIdForm-header">
										<Card.Title
											className="mb-0 pl-md-5 d-flex justify-content-center align-items-center"
										>
											<figure>
												<img
													src={pages[this.props.
														currentPage].content.
														headline.
														iconDetails.url}
													alt={pages[this.
														props.currentPage].
														content.headline.
														iconDetails.altText}
												/>
											</figure>
											<span>
												{pages[this.props.currentPage].content.headline.text}
											</span>
										</Card.Title>
									</Card.Header>
								}
								<Card.Body>
									<form
										className="px-md-5"
										onSubmit={/* istanbul ignore next */(e) =>
											this.onClickSubmit(e)}
										noValidate>
										<Form.Row>
											{pages[
												this.props.currentPage
											].content.primaryField &&
												this.getPrimaryField(
													pages[
														this.props.currentPage
													].content.primaryField, this.props.label
												)
											}
											{!this.props.resetUserIdSuccess && this.props.content.primaryButton[0] ?
												this.getPrimaryButton(
													this.props.content.primaryButton[0]
												) : ''}
											{this.props.currentPage === 0 && this.props.content.backToLoginLink[0] ?
												this.getBackToLoginLink(
													this.props.content.backToLoginLink[0]
												) : ''}
										</Form.Row>
									</form>
								</Card.Body>
							</Card>
							{modal.length ? this.renderModal(modal) : ''}
						</Col>
					</Row>
				</Container>
			</section>
		);
	}
}

ForgotUserIdForm.propTypes = {
	config: PropTypes.shape({
		align: PropTypes.oneOf(['', 'right', 'left', 'center']),
		height: PropTypes.oneOf(['short', 'tall']),
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		])
	}),
	content: PropTypes.shape({
		pages: PropTypes.arrayOf(PropTypes.shape({
			config: PropTypes.shape({
				theme: PropTypes.oneOf([
					'theme-background-dark',
					'theme-background-light',
					'theme-background-light-grey',
					'theme-background-grey',
					'theme-background-dark-grey'
				]),
				id: PropTypes.string,
				align: PropTypes.oneOf(['', 'right', 'left', 'center']),
				height: PropTypes.oneOf(['short', 'tall']),
				column: 2
			}),
			content: PropTypes.shape({
				headline: PropTypes.shape({
					iconDetails: PropTypes.shape({
						altText: PropTypes.string,
						href: PropTypes.string,
						title: PropTypes.string,
						url: PropTypes.string
					}).isRequired,
					text: PropTypes.string.isRequired
				}),
				primaryField: PropTypes.arrayOf(PropTypes.shape({
					dataType: PropTypes.string.isRequired,
					defaultValue: PropTypes.string,
					fieldLabel: PropTypes.string.isRequired,
					fieldType: PropTypes.string.isRequired,
					hint: PropTypes.string,
					isRequired: PropTypes.number.isRequired,
					maxLength: PropTypes.string,
					maxValue: PropTypes.string,
					minLength: PropTypes.string,
					minValue: PropTypes.string,
					name: PropTypes.string,
					options: PropTypes.arrayOf(PropTypes.any),
					placeHolder: PropTypes.string,
					prefix: PropTypes.string,
					suffix: PropTypes.string,
					textAlign: PropTypes.string,
					validations: PropTypes.arrayOf(PropTypes.shape({
						errorMessage: PropTypes.string.isRequired,
						type: PropTypes.string,
						validationRule: PropTypes.string.isRequired
					})),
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
				})).isRequired
			})
		})),
		primaryButton: PropTypes.arrayOf(PropTypes.shape({
			href: PropTypes.string,
			id: PropTypes.string,
			name: PropTypes.string,
			target: PropTypes.string,
			text: PropTypes.string.isRequired
		})).isRequired,
		backToLoginLink: PropTypes.arrayOf(PropTypes.shape({
			href: PropTypes.string,
			id: PropTypes.string,
			name: PropTypes.string,
			target: PropTypes.string,
			text: PropTypes.string.isRequired
		})).isRequired,
		modal: PropTypes.arrayOf(PropTypes.shape({
			userRecoveredModal: PropTypes.shape({
				id: PropTypes.string,
				title: PropTypes.string,
				iconDetails: PropTypes.shape({
					url: PropTypes.string.isRequired,
					altText: PropTypes.string
				}),
				primaryButton: PropTypes.shape({
					id: PropTypes.string,
					href: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					target: PropTypes.string,
					name: PropTypes.string
				}),
				closeLink: PropTypes.shape({
					id: PropTypes.string,
					altText: PropTypes.string,
					title: PropTypes.string,
					image_url: PropTypes.string.isRequired,
					url: PropTypes.string
				}),
				paragraph: PropTypes.string.isRequired
			})
		})),
		questions: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string.isRequired,
			value: PropTypes.string.isRequired
		}))
	}),
	className: PropTypes.string,
	label: PropTypes.string,
	questionId: PropTypes.string,
	currentPage: PropTypes.number,
	onSubmitButtonClicked: PropTypes.func,
	isInvalid: PropTypes.object,
	onHandleChanged: PropTypes.func,
	onHandleBlur: PropTypes.func,
	errors: PropTypes.object,
	forgotUserIdFormData: PropTypes.object,
	userId: PropTypes.string.isRequired,
	userRecoveredModal: PropTypes.object,
	show: PropTypes.bool.isRequired,
	handleClose: PropTypes.func,
	modalClose: PropTypes.func,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	resetUserIdSuccess: PropTypes.bool.isRequired,
	showWrongUserInfo: PropTypes.bool.isRequired,
	showWrongSecurityQuestionsInfo: PropTypes.bool.isRequired
};

export default withRouter(ForgotUserIdForm);













