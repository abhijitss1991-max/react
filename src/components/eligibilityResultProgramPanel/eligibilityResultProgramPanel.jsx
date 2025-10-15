/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

import React from "react";
import { Prompt } from "react-router-dom";
import { Button, Row, Col } from "react-bootstrap";
import PropTypes from "prop-types";

import "./eligibilityResultProgramPanel.less";
import CustomModal from "../modal/customModal";
import ProgramCard from "../programCard/programCard";
import Headline from "../headline/headline";
import Survey from "../Survey/Survey";

class EligibilityResultProgramPanel extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			submitted: false,
			nextLocation: "",
			showWarningModal: false,
			showSurveyModal: false,
			surveySwitchOff: true
		};
		this.handleShowWarningModal = this.handleShowWarningModal.bind(this);
	}
	
	handleClose = () => {
		this.setState({ showWarningModal: false });
	};
	
	handleShowWarningModal = nextLocation => {
		this.setState({
			showWarningModal: true,
			nextLocation: nextLocation.pathname
		});
	};
	/* istanbul ignore next */
	onWarningModalButtonClick = () => {
		this.setState({ submitted: true }, () => this.props.onWarningModalButtonClick(this.state.nextLocation));
	};

	renderWarningModal() {
		return (
			<CustomModal
				{...this.props.modal[0].warningModal}
				show={this.state.showWarningModal}
				onHide={this.handleClose}
				onModalButtonClick={this.onWarningModalButtonClick}
			/>
		);
	}
	
	handleBlockedNavigation = nextLocation => {
		if (!this.state.submitted) {
			this.handleShowWarningModal(nextLocation);
			return false;
		}
		return true;
	};
	
	onApplyNowButtonClick = () => {
		this.state.surveySwitchOff
			? this.setState({
					showSurveyModal: true
			  })
			: this.setState(
					{
						submitted: true,
						showSurveyModal: false
					},
					() => this.props.onApplyNowButtonClick()
			  );
	};

	turnoffSurvey = () => {
		this.setState({ surveySwitchOff: false });
	};

	onSurveyCloseHandle = (isSubmitted, isSurveyPosted = false) => {
		if (isSubmitted) {
			this.setState(
				{
					submitted: true,
					showSurveyModal: false
				}, () => {
					this.props.onApplyNowButtonClick()
				}
			)
		} else {
			this.setState(
				{
					showSurveyModal: false
				},
				() => { this.turnoffSurvey() }
			);
		}
	};
	renderSurveyModal = modalState => {
		return (
			<Survey
				showSurveyModal={modalState}
				screenName="screening"
				showStarRating={true}
				onSurveyClose={this.onSurveyCloseHandle}
			/>
		);
	};
	isChecked = (programId, programs) => {
		let isChecked = false;
		for (const program of programs) {
			if (programId === program.programId && program.checked) {
				isChecked = true;
				break;
			}
		}
		return isChecked;
	};
	
	setCheckedItems = (checked, id) => {
		this.props.onCheckedChanged(checked, id);
	};

	render() {
		return (
			<div
				className={`${this.props.config.theme || "theme-background-light-grey"}
			eligibility-result-program-panel-container py-3
			${this.props.className || ""}`}
				id={this.props.config.id || ""}
			>
				<Prompt when={!this.state.submitted} message={this.handleBlockedNavigation} />
				<Row>
					<Col md={12}>
						{/* {this.props.eligible &&  */}
						{this.props.content.headline &&
							this.props.content.headline.eligibilityText && (
								<Headline
									text={
										this.props.content.headline
											.eligibilityText
									}
									secondary={false}
								/>
							)}
					</Col>
				</Row>
				<Row className="mb-3">
					{this.props.content.programs &&
						this.props.content.programs.items &&
						this.props.content.programs.items.length > 0 &&
						this.props.content.programs.items.map(item => (
							<Col
								lg={3}
								key={item.id || ""}
								className="d-flex justify-content-center py-4
							px-0 px-lg-3"
							>
								<ProgramCard
									textAlign={
										this.props.content.programs.textAlign
									}
									item={item}
									isChecked={this.isChecked(
										item.programId,
										this.props.programs
									)}
									hasBorder={this.isChecked(
										item.programId,
										this.props.programs
									)}
									onCheckedChanged={this.setCheckedItems}
								/>
							</Col>
						))}
				</Row>
				<Row className="mb-3">
					{this.props.content.applyButton && this.props.content.applyButton.buttonText && (
						<Button
							variant="dark mx-auto"
							className="ripple"
							onClick={this.onApplyNowButtonClick}
						>
							{this.props.content.applyButton.buttonText.toUpperCase()}
						</Button>
					)}
				</Row>
				{this.props.modal[0] && this.props.modal[0].warningModal
					? this.renderWarningModal()
					: ""}
				{this.state.showSurveyModal ? this.renderSurveyModal(this.state.showSurveyModal) : ""}
			</div>
		);
	}
}

EligibilityResultProgramPanel.propTypes = {
	onApplyNowButtonClick: PropTypes.func.isRequired,
	config: PropTypes.shape({
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			"theme-background-dark",
			"theme-background-light",
			"theme-background-light-grey",
			"theme-background-grey",
			"theme-background-dark-grey"
		]),
		height: PropTypes.oneOf(["short", "tall"]),
		align: PropTypes.oneOf(["right", "left", "center"])
	}),
	content: PropTypes.shape({
		headline: PropTypes.shape({
			eligibilityText: PropTypes.string.isRequired,
			noEligibilityText: PropTypes.string.isRequired,
			textAlign: PropTypes.oneOf(["right", "left", "center"])
		}).isRequired,
		applyButton: PropTypes.shape({
			buttonText: PropTypes.string.isRequired,
			textAlign: PropTypes.oneOf(["right", "left", "center"])
		}).isRequired,
		programs: PropTypes.shape({
			textAlign: PropTypes.oneOf(["right", "left", "center"]),
			items: PropTypes.arrayOf(
				PropTypes.shape({
					id: PropTypes.string.isRequired,
					programId: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					isChecked: PropTypes.bool,
					programContent: PropTypes.string.isRequired,
					tooltipContent: PropTypes.string,
					iconDetails: PropTypes.shape({
						url: PropTypes.string.isRequired,
						altText: PropTypes.string,
						title: PropTypes.string
					}),
					tooltipLink: PropTypes.shape({
						text: PropTypes.string.isRequired,
						href: PropTypes.string.isRequired,
						target: PropTypes.string,
						title: PropTypes.string
					})
				})
			).isRequired
		}).isRequired
	}),
	className: PropTypes.string,
	eligible: PropTypes.bool.isRequired,
	programs: PropTypes.arrayOf(
		PropTypes.shape({
			programId: PropTypes.string.isRequired,
			programName: PropTypes.string.isRequired,
			checked: PropTypes.bool.isRequired
		})
	).isRequired,
	modal: PropTypes.arrayOf(
		PropTypes.shape({
			warningModal: PropTypes.shape({
				id: PropTypes.string,
				title: PropTypes.string.isRequired,
				paragraph: PropTypes.string.isRequired,
				primaryButton: PropTypes.shape({
					href: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					id: PropTypes.string,
					target: PropTypes.oneOf(["_self", "_blank", ""])
				}),
				secondaryButton: PropTypes.shape({
					href: PropTypes.string.isRequired,
					text: PropTypes.string.isRequired,
					id: PropTypes.string,
					target: PropTypes.oneOf(["_self", "_blank", ""])
				}),
				closeLink: PropTypes.shape({
					image_url: PropTypes.string,
					altText: PropTypes.string,
					title: PropTypes.string
				})
			})
		})
	),
	onCheckedChanged: PropTypes.func,
	onWarningModalButtonClick: PropTypes.func
};

EligibilityResultProgramPanel.defaultProps = {
	viewport: "dedicated",
	config: {
		id: "1",
		textAlign: "center",
		theme: "theme-background-light-grey",
		height: "tall"
	},
	content: {
		headline: {
			textAlign: "center",
			eligibilityText: "Based on what you told us...",
			noEligibilityText: "You are not eligible for any program"
		},
		applyButton: {
			textAlign: "center",
			buttonText: "Apply Now"
		},
		programs: {
			textAlign: "center",
			items: [
				{
					id: "1",
					programId: "P01",
					text: "Health Coverage",
					isChecked: false,
					programContent: "Federal and state programs",
					tooltipContent: "Lorem Ipsum is simply dummy text.",
					iconDetails: {
						url: "",
						altText: "Health Coverage",
						title: "Health Coverage"
					},
					tooltipLink: {
						text: "WHAT IS THIS?",
						href: "",
						target: "",
						title: ""
					}
				},
				{
					id: "2",
					programId: "P02",
					text: "Help Paying for Food",
					isChecked: true,
					programContent: "Supplemental Nutrition Assistance Program",
					tooltipContent: "Lorem Ipsum is simply dummy text.",
					iconDetails: {
						url: "",
						altText: "Help Paying for Food",
						title: "Help Paying for Food"
					},
					tooltipLink: {
						text: "WHAT IS THIS?",
						href: "",
						target: "",
						title: ""
					}
				},
				{
					id: "3",
					programId: "P03",
					text: "Emergency Cash Assistance",
					isChecked: false,
					programContent: "Temporary Assistance for Needy Families",
					tooltipContent: "Lorem Ipsum is simply dummy text.",
					iconDetails: {
						url: "",
						altText: "Emergency Cash Assistance",
						title: "Emergency Cash Assistance"
					},
					tooltipLink: {
						text: "WHAT IS THIS?",
						href: "",
						target: "",
						title: ""
					}
				},
				{
					id: "4",
					programId: "P04",
					text: "Energy Assistance",
					isChecked: false,
					programContent: "Low Income Home Energy Assistance Program",
					tooltipContent: "Lorem Ipsum is simply dummy text.",
					iconDetails: {
						url: "",
						altText: "Energy Assistance",
						title: "Energy Assistance"
					},
					tooltipLink: {
						text: "WHAT IS THIS?",
						href: "",
						target: "",
						title: ""
					}
				}
			]
		}
	},
	className: "eligibilityResultProgramPanel",
	eligible: false,
	programs: [],
	onCheckedChanged: () => {}
};

export default EligibilityResultProgramPanel;
