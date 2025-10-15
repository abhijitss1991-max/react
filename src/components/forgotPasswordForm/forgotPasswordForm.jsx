import React from 'react';
import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { Link, withRouter } from 'react-router-dom';
import PropTypes from 'prop-types';
import { FormLabel } from '@material-ui/core';
import { Prompt } from 'react-router-dom';

import GuideLines from '../guideLines/guideLines';
import FormInput from '../materialUI/formInput/formInput';
import FormCheckbox from '../materialUI/formCheckbox/formCheckbox';
import CustomModal from '../../components/modal/customModal';
import PasswordStrengthProgressBar from
	'../passwordStrengthProgressBar/passwordStrengthProgressBar';

import * as inputTypes from '../../constants/inputTypes';

import './forgotPasswordForm.less';

export class ForgotPasswordForm extends React.Component {

	getPrimaryField(primaryField, label) {

		const { errors, isInvalid, forgotPasswordFormData, currentPage } = this.props;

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
									fieldError={isInvalid[item.name] ?
										isInvalid[item.name] : false}
									errorMessage={errors[item.name] ?
										errors[item.name] : ''}
									formData={forgotPasswordFormData[item.name]}
									showPassword={item.name === 'password' ? forgotPasswordFormData.showPassword : item.name === 'confirmPassword' ? forgotPasswordFormData.showConfirmPassword : item.name === 'newPassword' ? forgotPasswordFormData.showNewPassword : item.name === 'confirmNewPassword' ? forgotPasswordFormData.showConfirmNewPassword : false}
									handleChange={/* istanbul ignore next */(e) => this.props.onHandleChanged(e, item, this.props.content.pages, this.props.content.questions)}
									handleBlur={/* istanbul ignore next */(e) => this.props.onHandleBlur(e, item, this.props.content.pages, this.props.content.questions)}
								/>
							</Form.Group>
						</React.Fragment>
					);
				case inputTypes.CHECKBOX:
					/* istanbul ignore next */
					return (
						<Form.Group
							key={i}
							as={Col}
							className={'checkbox-root mb-0 d-flex justify-content-end'}
							md={12}
						>
							<FormCheckbox
								field={item}
								fieldError={isInvalid[item.name] ? isInvalid[item.name] : false}
								errorMessage={errors[item.name] ? errors[item.name] : ''}
								formData={forgotPasswordFormData[item.name]}
								handleChange={(e) => this.props
									.onHandleChanged(e, item, this.props.content.pages, this.props.content.questions)}
							/>
						</Form.Group>
					);
				case inputTypes.PROGRESSBAR:
					/* istanbul ignore next */
					return (
						<React.Fragment key={i}>
							<Form.Group
								as={Col}
								md={12}
								className="progessbar-root"
							>
								<PasswordStrengthProgressBar
									passwordStrength={
										this.props.passwordStrength
									}
									passwordStrengthProgress={
										this.props.passwordStrengthProgress
									}
									item={item}
								/>
							</Form.Group>
							{item.guidelineInfo ? (
								<Form.Group
									as={Col}
									md={12}
									className="p-root"
								>
									<GuideLines
										{...item.guidelineInfo.content}
									/>
								</Form.Group>
							) : ''}
						</React.Fragment>
					);
				case inputTypes.IMAGE:
					/* istanbul ignore next */
					return (
						<React.Fragment key={i}>
							<Form.Group
								as={Col}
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
				case inputTypes.LABEL:
					/* istanbul ignore next */
					return (
						<React.Fragment key={i}>
							<Form.Group
								as={Col}
								md={12}
							>
								<div className="text-center">
									{currentPage === 5 && <label className="msg-success">{item.fieldLabel}</label>}
									{currentPage !== 5 && <label>{item.fieldLabel}</label>}
								</div>
							</Form.Group>
						</React.Fragment>
					);
				default:
					return null;
			}
		});
	}

	onClickSubmit = (e) => {
		e.preventDefault();
		this.props.onSubmitButtonClicked(
			this.props.content.pages,
			this.props.content.questions
		);
	}

	onSecondaryButtonClick = (href) => {
		if (href !== '') {
			this.props.history.push('/user/my-account');
		}
	}

	onOkButtonClick = (href) => {
		this.props.showSurvey(href)
		// if (href !== '') {
		// 	this.props.history.push(href);
		// }
	}

	renderAccountLockedModal() {
		return (
			<div className="modal">
				<CustomModal {...this.props.accountLockedModal}
					show={this.props.showAccountLockedError}
					onHide={this.props.onAccountLockedModalButtonClick}
					onModalButtonClick={this.props.onAccountLockedModalButtonClick} />
			</div>
		);
	}
	renderWrongUserIdModal() {
		return (
			<div className="modal">
				<CustomModal {...this.props.wrongUserIdModal}
					show={this.props.showWrongUserId} onHide={this.props.handleClose}
					onModalButtonClick={this.props.handleClose} />
			</div>
		);
	}
	/* istanbul ignore next */
	renderOldPasswordModal() {
		return (
			<div className="modal">
				<CustomModal {...this.props.oldPasswordModal}
					show={this.props.showOldPasswordError} onHide={this.props.handleClose}
					onModalButtonClick={this.props.handleClose} />
			</div>
		);
	}

	renderInvalidCredentialModal() {
		let paragraph = this.props.invalidCredentialModal.paragraph;
		if (this.props.updateUserPassword) {
			paragraph = this.props.updateUserPassword.message;
			// const resData = this.props.updateUserPassword.data.loginAttemptsRemaining;
			// const invalidAttemptMsgs = paragraph.split('***');
			// paragraph = (invalidAttemptMsgs.length > 0) ? ((invalidAttemptMsgs.length === 1) ? invalidAttemptMsgs[0] : invalidAttemptMsgs[resData - 1]) : '';
			// paragraph = paragraph.split('*#').length > 1 ?
			// 	`${paragraph.split('*#')[0]}${resData}${paragraph.split('*#')[1]}` : paragraph;
		}
		return (
			<div className="modal">
				<CustomModal {...this.props.invalidCredentialModal}
					paragraph={paragraph}
					size="lg"
					show={this.props.showInvalidCredentialError}
					onHide={this.props.handleClose}
					onModalButtonClick={this.props.handleClose} />
			</div>
		);
	}

	renderSuccessModal() {
		return (
			<div className="modal">
				<CustomModal {...this.props.successModal}
					paragraph={this.props.successModal.paragraph}
					show={this.props.showSuccessModal}
					onHide={this.props.onSuccessModalButtonClick}
					onModalButtonClick={this.props.onSuccessModalButtonClick} />
			</div>
		);
	}

	renderErrorModal() {
		return (
			<div className="modal">
				<CustomModal {...this.props.errorModal}
					show={this.props.showErrorModal} onHide={this.props.handleClose}
					onModalButtonClick={this.props.handleClose} />
			</div>
		);
	}

	/* istanbul ignore next */
	renderWarningModal() {
		return (
			<div className="modal">
				<CustomModal {...this.props.warningModal}
					show={this.props.showWarningError} onHide={this.props.handleClose}
					onModalButtonClick={this.props.onWarningModalButtonClick} />
			</div>
		);
	}

	getPrimaryButton(primaryButton, colwidth, extraClass) {
		const classNameVar = 'primary-button ' + extraClass;
		return (
			<Form.Group
				as={Col}
				md={colwidth}
				className="mt-3 d-flex justify-content-center"
			>
				<Button variant="dark"
					type="submit"
					className={classNameVar}
					onClick={(e) =>
						this.onClickSubmit(e)}>
					{primaryButton.text.toUpperCase()}
				</Button>
			</Form.Group>
		);
	}

	/* istanbul ignore next */
	getOkButton(secondaryButton) {
		return (
			<Form.Group
				as={Col}
				md={12}
				className="mt-3 d-flex justify-content-center"
			>
				<Button variant="dark"
					type="button"
					onClick={() =>
						this.onOkButtonClick(secondaryButton.href)}>
					{secondaryButton.text.toUpperCase()}
				</Button>
			</Form.Group>
		);
	}

	/* istanbul ignore next */
	getSecondaryButton(secondaryButton) {
		return (
			<Form.Group
				as={Col}
				md={6}
				className="mt-3 d-flex justify-content-center"
			>
				<Button variant="outline-dark"
					type="button"
					className="secondary-button"
					onClick={() =>
						this.onSecondaryButtonClick(secondaryButton.href)}>
					{secondaryButton.text.toUpperCase()}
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
				{backToLoginLink && backToLoginLink.href &&
					<Link className="custom-link" to={backToLoginLink.href}>
						{backToLoginLink.text}
					</Link>
				}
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
			pages
		} = content;
		return (
			<section className={`${config.theme} pt-3 pb-5 py-md-5	${className || ''}`}
			>
				<Container
					id={config.id}
				>
					<Prompt
						when={!this.props.isBlocking && this.props.currentPage === 4}
						message={this.props.handleBlockedNavigation} />
					<Row className="mb-3 justify-content-center">
						<Col md={{ span: 8 }}>
							<Card className="forgotPasswordForm">
								{pages[this.props.currentPage].
									content.headline.text !== '' &&
									<Card.Header className="forgotPasswordForm-header">
										<Card.Title
											className="mb-0 pl-md-5 d-flex justify-content-center align-items-center"
										>
											<figure>
												<img
													src={pages[this.props.
														currentPage].content
														.headline.iconDetails
														.url}
													alt={pages[this.props.
														currentPage].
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
													].content.primaryField, this
														.props.label
												)
											}

											{(!this.props.fromDashboardScreen &&
												!this.props.resetUserPasswordSuccess &&
												this.props.content.primaryButton[0]) ?
												this.getPrimaryButton(
													this.props.content.primaryButton[0], 12, ''
												) : ''}

											{(this.props.fromDashboardScreen === true &&
												!this.props.resetUserPasswordSuccess &&
												this.props.content.primaryButton[1]) ?
												this.getPrimaryButton(
													this.props.content.primaryButton[1], 6, 'forgot-password-save-button'
												) : ''}

											{(this.props.fromForgotPassword &&
												this.props.content.secondaryButton[0]) ?
												this.getOkButton(
													this.props.content.secondaryButton[0]
												) : ''}

											{(this.props.fromDashboardScreen === true && !this.props.
												resetUserPasswordSuccess && this.
													props.content.
													secondaryButton[1]) ?
												this.getSecondaryButton(
													this.props.content.
														secondaryButton[1]
												) : ''}
											{(!this.props.fromForgotPassword && !this.props.fromDashboardScreen &&
												this.props.content.
													backToLoginLink[0]) ?
												this.getBackToLoginLink(
													this.props.
														content.
														backToLoginLink[0]
												) : ''}
										</Form.Row>
									</form>
								</Card.Body>
							</Card>
							{this.props.showAccountLockedError ? this.renderAccountLockedModal() : ''}
							{this.props.show ? this.renderAccountLockedModal() : ''}
							{this.props.showWrongUserId ? this.renderWrongUserIdModal() : ''}
							{this.props.showOldPasswordError ? this.renderOldPasswordModal() : ''}
							{this.props.showWarningError ? this.renderWarningModal() : ''}
							{this.props.showInvalidCredentialError ? this.renderInvalidCredentialModal() : ''}
							{this.props.showSuccessModal ? this.renderSuccessModal() : ''}
							{this.props.showErrorModal ? this.renderErrorModal() : ''}
						</Col>
					</Row>
				</Container>
			</section>
		);
	}
}

ForgotPasswordForm.propTypes = {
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
		questions: PropTypes.arrayOf(PropTypes.shape({
			id: PropTypes.string.isRequired,
			value: PropTypes.string.isRequired
		})),
		primaryButton: PropTypes.arrayOf(PropTypes.shape({
			href: PropTypes.string,
			id: PropTypes.string,
			name: PropTypes.string,
			target: PropTypes.string,
			text: PropTypes.string.isRequired
		})).isRequired,
		secondaryButton: PropTypes.arrayOf(PropTypes.shape({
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
		})).isRequired
	}),
	className: PropTypes.string,
	label: PropTypes.string,
	questionId: PropTypes.string,
	currentPage: PropTypes.number,
	fromDashboardScreen: PropTypes.bool,
	successModal: PropTypes.object,
	showSuccessModal: PropTypes.bool,
	showAccountLockedError: PropTypes.bool,
	showInvalidCredentialError: PropTypes.bool,
	showWrongUserId: PropTypes.bool,
	showOldPasswordError: PropTypes.bool,
	showWarningError: PropTypes.bool,
	showErrorModal: PropTypes.bool,
	invalidCredentialModal: PropTypes.object,
	warningModal: PropTypes.object,
	errorModal: PropTypes.object,
	onSuccessModalButtonClick: PropTypes.func,
	onSubmitButtonClicked: PropTypes.func,
	updateUserPassword: PropTypes.object,
	isInvalid: PropTypes.object,
	onHandleChanged: PropTypes.func,
	onHandleBlur: PropTypes.func,
	passwordStrength: PropTypes.string,
	passwordStrengthProgress: PropTypes.number,
	errors: PropTypes.object,
	forgotPasswordFormData: PropTypes.object,
	accountLockedModal: PropTypes.object,
	wrongUserIdModal: PropTypes.object,
	oldPasswordModal: PropTypes.object,
	show: PropTypes.bool.isRequired,
	handleClose: PropTypes.func,
	onAccountLockedModalButtonClick: PropTypes.func,
	history: PropTypes.shape({
		push: PropTypes.func
	}),
	resetUserPasswordSuccess: PropTypes.bool
};

export default withRouter(ForgotPasswordForm);
