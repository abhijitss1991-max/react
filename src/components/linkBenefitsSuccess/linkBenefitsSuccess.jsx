import React from "react";
import { Row, Col, Button, Form, Card, Container, Accordion, Image } from "react-bootstrap";
import PropTypes from "prop-types";
import htmlToReact from "html-to-react";
import * as types from "../../constants/inputTypes";
import { withRouter } from "react-router-dom";
import "./linkBenefitsSuccess.less";
import Storage from "../../utils/storage";

const LinkBenefitsSuccessForm = props => {
	const { className, config, content, componentState, onClickButton } = props;

	const { headline, primaryFields, secondaryFields, primaryButton, secondaryButton, modal } = content;

	let defaultLangId = Storage.getItem("defaultLangCode");
	defaultLangId = defaultLangId ? defaultLangId : "en";

	const htmlToReactParser = new htmlToReact.Parser();

	const getFormFields = (field, index) => {
		//const { formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.PARAGRAPH:
				return (
					<>
						<Form.Group
							key={index}
							as={Col}
							md={12}
							className={`text-md-${field.textAlign} text-center p-root`}
						>
							<Form.Label>
								{htmlToReactParser.parse(field.headerText)}
							</Form.Label>
						</Form.Group>
						<Form.Group
							key={index}
							as={Col}
							md={4}
							className={`text-md-${field.textAlign} text-center p-root`}
						>
							{field.bannerImage ? (
								<Image
									className="banner-image"
									src={`${field.bannerImage.url}`}
									alt={`${field.bannerImage.alt}`}
									title={`${field.bannerImage.title}`}
								/>
							) : (
								""
							)}
						</Form.Group>
						<Form.Group
							key={index}
							as={Col}
							md={8}
							className={`text-md-${field.textAlign} text-center p-root`}
						>
							<Form.Label>
								{htmlToReactParser.parse(field.defaultValue)}
							</Form.Label>
						</Form.Group>
					</>
				);
			default:
				/* istanbul ignore next */
				return null;
		}
	};
	const getSecondaryFormFields = (field, index) => {
		//const { formDataSet } = componentState;
		switch (field.fieldType.toUpperCase()) {
			case types.PARAGRAPH:
				return (
					<Form.Label className="lable-text">
						{htmlToReactParser.parse(field.defaultValue)}
					</Form.Label>
				);
			default:
				/* istanbul ignore next */
				return null;
		}
	};
	const getSecondaryButton = secondaryButton => {
		return (
			<Button
				variant="dark light-blue"
				onClick={/* istanbul ignore next */ e => onClickButton(secondaryButton[0].href)}
			>
				{secondaryButton[0].text.toUpperCase()}
			</Button>
		);
	};
	const getPrimaryButton = primaryButton => {
		return (
			<Form.Group as={Col} md={12} className="mt-3 text-center">
				<Button
					variant="dark small-width"
					onClick={/* istanbul ignore next */ e => onClickButton(primaryButton[0].href,true)}
				>
					{primaryButton[0].text.toUpperCase()}
				</Button>
			</Form.Group>
		);
	};
	return (
		<section
			className={`${config.theme || "theme-background-light-grey"} py-3 py-md-5 bg-grey
			${className || ""}`}
		>
			<Container className="mb-5" id={config.id || ""}>
				<Row className="mb-3 justify-content-center no-gutters">
					<Col md={{ span: 12 }}>
						<Card className="link-benefits-card-success-wrap section-style">
							<Card.Header>
								<Card.Title
									className="justify-content-center
									mb-0
									pl-md-5 d-flex align-items-center"
								>
									<span>{headline.text}</span>
								</Card.Title>
							</Card.Header>
							<Card.Body>
								<Form className="px-md-5" noValidate>
									<Form.Row>
										{primaryFields &&
											primaryFields.map(
												(elem, index) =>
													getFormFields(
														elem,
														index
													)
											)}
										<Form.Group className="text-center p-root form-group col-md-12 secondary-section">
											{secondaryFields &&
												secondaryFields.map(
													(elem, index) =>
														getSecondaryFormFields(
															elem,
															index
														)
												)}
											{secondaryButton
												? getSecondaryButton(
														secondaryButton
												  )
												: ""}
										</Form.Group>
										{primaryButton
											? getPrimaryButton(
													primaryButton
											  )
											: ""}
									</Form.Row>
								</Form>
							</Card.Body>
						</Card>
					</Col>
				</Row>
			</Container>
		</section>
	);
};

LinkBenefitsSuccessForm.propTypes = {
	componentState: PropTypes.object.isRequired,
	onClickButton: PropTypes.func.isRequired,
	viewport: PropTypes.string,
	config: PropTypes.shape({
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			"theme-background-dark",
			"theme-background-light",
			"theme-background-light-grey",
			"theme-background-grey",
			"theme-background-dark-grey"
		]),
		icon: PropTypes.shape({
			url: PropTypes.string,
			alt: PropTypes.string,
			title: PropTypes.string
		}),
		height: PropTypes.oneOf(["short", "tall"]),
		align: PropTypes.oneOf(["right", "left", "center"])
	}),
	content: PropTypes.shape({
		headline: PropTypes.shape({
			text: PropTypes.string.isRequired,
			iconDetails: PropTypes.shape({
				url: PropTypes.string,
				altText: PropTypes.string
			})
		}).isRequired,

		secondaryFields: PropTypes.arrayOf(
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
						value: PropTypes.string.isRequired,
						title: PropTypes.string.isRequired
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
						value: PropTypes.string.isRequired,
						title: PropTypes.string.isRequired
					})
				),
				minLength: PropTypes.string,
				maxLength: PropTypes.string,
				minValue: PropTypes.string,
				maxValue: PropTypes.string
			})
		),

		secondaryButton: PropTypes.arrayOf(
			PropTypes.shape({
				id: PropTypes.string,
				name: PropTypes.string,
				href: PropTypes.string,
				text: PropTypes.string.isRequired,
				target: PropTypes.string
			}).isRequired
		),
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
					secondaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(["_self", "_blank", ""])
					}),
					primaryButton: PropTypes.shape({
						href: PropTypes.string.isRequired,
						text: PropTypes.string.isRequired,
						id: PropTypes.string,
						target: PropTypes.oneOf(["_self", "_blank", ""])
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
							guidelines: PropTypes.arrayOf(PropTypes.string)
						})
					})
				})
			})
		)
	}),
	className: PropTypes.string
};

export default withRouter(LinkBenefitsSuccessForm);
