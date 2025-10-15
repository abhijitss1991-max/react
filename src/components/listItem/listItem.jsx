import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
	Row,
	Col,
	Card,
	Accordion,
	ProgressBar
} from 'react-bootstrap';
import htmlToReact from 'html-to-react';

import './listItem.less';

import InlineLink from '../inlineLink/inlineLink';
import CustomModal from '../modal/customModal';

class ListItem extends Component {
	constructor(props) {
		super(props);
		this.state = {
			accordians: null,
			isModalOpen: false
		};
		this.htmlToReactParser = new htmlToReact.Parser();
	}

	toggleAccordian = (i) => {
		let accordians;
	/* istanbul ignore if */
		if (this.state.accordians) {
			accordians = { ...this.state.accordians };
			for (const accordian in accordians) {
				if (accordian !== `accordian-${i}`) {
					accordians[accordian] = false;
				}
			}
		/* istanbul ignore next */
			accordians[`accordian-${i}`] = !accordians[`accordian-${i}`];
		} else {
			accordians = {};
			accordians[`accordian-${i}`] = true;
		}

		this.setState({
			accordians: accordians
		});
	}

	renderProgressBar() {
		const progress = this.props.progress.map((item, i) => {
			return (
				<React.Fragment key={`progress-${i}-${item.id}`}>
					{item.description &&
						<div
							className="instruction-progress my-2">
							<Row className="instruction-progress-row pl-md-5 pl-2 flex-column-reverse flex-md-row">
								<Col lg={8} xs={12} className="align-self-center pl-md-5">
									<div className="custom-progress-bar">
										<ProgressBar
											now={100}
											variant={`${(item.complete) ?
												'success' : 'warning'}`} />
									</div>
								</Col>
								<Col lg={4} xs={12} className="align-self-center text-center text-md-left">
									<p className="description mb-0">
										{item.description}
									</p>
								</Col>
							</Row>
							<Row className="mt-4 progress-title-style">
								<Col>
									<p className="title">
										{item.title}
									</p>
								</Col>
							</Row>
						</div>
					}
				</React.Fragment>
			);
		});

		return progress;
	}

	renderPrograms() {
		const programs = this.props.programs.map((program, i) => {
			return (
				<Card key={`program-${i}-${program.id}`}>
					<Accordion.Toggle as={Card.Header} eventKey={program.id}
						tabIndex={0}
						onClick={/* istanbul ignore next */() => this.toggleAccordian(i)}
						onKeyUp={/* istanbul ignore next */(e) => {
							const keyCode = e.keyCode || e.which;
							if (keyCode === 13) {
								this.toggleAccordian(i);
							}
						}}
						className="accordian-card-toggle pr-3">
						{program.text}
						<div className={(this.state.accordians &&
							this.state.accordians[`accordian-${i}`]) ?
							'accordian-open' : 'accordian-close'}>
						</div>
					</Accordion.Toggle>
					<div eventKey={program.id} className={`collapse ${(this.state.accordians &&
						this.state.accordians[`accordian-${i}`]) ?
						'show' : ''}`}>
						<React.Fragment>
							<Card.Body>
								{this.htmlToReactParser.parse(program.programContent)}
							</Card.Body>
							<Card.Footer className="text-right">
								{program.tooltipLink &&
									<a
										href={program.tooltipLink.href || ''}
										target={program
											.tooltipLink.target || '_blank'}
										title={program.tooltipLink.title || ''}>
										{program.tooltipLink.text || 'Learn More'}
									</a>
								}
							</Card.Footer>
						</React.Fragment>
					</div>
				</Card>
			);
		});

		return programs;
	}
/* istanbul ignore next */
	openModal = () => {
		this.setState({
			isModalOpen: true
		});
	}
/* istanbul ignore next */
	closeModal = () => {
		this.setState({
			isModalOpen: false
		});
	}

	render() {
		return (
			<li className="list-item-container ">
				{this.props.headline && !this.props.headline.links &&
					<p className="headline-title">
						<span>
							{this.props.headline.title &&
								this.htmlToReactParser.parse(this.props.headline.title)}
						</span>
					</p>
				}
				{this.props.headline &&
					<p className="headline-text">
						<span>
							{this.props.headline.links && !this.props.headline.links.text &&
								this.htmlToReactParser.parse(this.props.headline.text)}
							{!this.props.headline.links && this.props.headline.text &&
								this.htmlToReactParser.parse(this.props.headline.text)}
							{this.props.headline.links && this.props.headline.links.text &&
								<InlineLink
									text={this.props.headline.text}
									links={[this.props
										.headline.links]}
								/>}
							{this.props.headline.iconDetails &&
								<img
									className="ml-3"
									src={this.props.headline.iconDetails.url}
									alt={this.props.headline.iconDetails.altText}
									title={this.props.headline.iconDetails.title}
								/>}
						</span>
					</p>
				}
				{this.props.programs && this.props.programs.length > 0 &&
					<Row className="py-3 program-list">
						<Col xs={{ span: 8, offset: 2 }}>
							<Accordion defaultActiveKey="0">
								{this.renderPrograms()}
							</Accordion>
						</Col>
					</Row>
				}

				{this.props.progress && this.props.progress.length > 0 &&
					<React.Fragment>
						{this.renderProgressBar()}
					</React.Fragment>
				}

				{this.props.video && this.props.video.url &&
					<div className="d-flex justify-content-center">
						<Row>
							<Col md={{ span: 12 }} className="thumbnail">
								{this.props.video &&
									this.props.video.thumbnail &&
									<React.Fragment>
										<img
											src={this.props.video
												.thumbnail.url || ''}
											alt={this.props.video
												.thumbnail.altText || ''}
										/>

										<div
											className="play-button"
									onClick={/* istanbul ignore next */(e) => this.openModal(e)}
									onKeyUp={/* istanbul ignore next */(e) => {
												const keyCode = e.keyCode || e.which;
												if (keyCode === 13) {
													this.openModal(e);
												}
											}}
											tabIndex={0}
											role="button"
											aria-pressed="false"
										></div>

										<CustomModal
											{...this.props.video}
									onHide={/* istanbul ignore next */(e) => this.closeModal(e)}
											onModalButtonClick={() => { }}
											show={this.state.isModalOpen}
											primaryButton={null}
											secondaryButton={null} />
									</React.Fragment>
								}
							</Col>
						</Row>
					</div>
				}
			</li>
		);
	}
}

ListItem.propTypes = {
	id: PropTypes.string.isRequired,
	headline: PropTypes.shape({
		text: PropTypes.string.isRequired,
		links: PropTypes.shape({
			id: PropTypes.string.isRequired,
			text: PropTypes.string.isRequired,
			href: PropTypes.string.isRequired,
			target: PropTypes.string
		}),
		iconDetails: PropTypes.shape({
			url: PropTypes.string.isRequired,
			altText: PropTypes.string.isRequired,
			title: PropTypes.string.isRequired
		})
	}).isRequired,
	video: PropTypes.shape({
		title: PropTypes.string,
		paragraph: PropTypes.string,
		closeLink: PropTypes.shape({
			image_url: PropTypes.string,
			altText: PropTypes.string,
			title: PropTypes.string
		}),
		url: PropTypes.string,
		autoPlay: PropTypes.bool,
		muted: PropTypes.bool,
		thumbnail: PropTypes.shape({
			url: PropTypes.string,
			altText: PropTypes.string
		})
	}),
	programs: PropTypes.arrayOf(PropTypes.shape({
		id: PropTypes.string.isRequired,
		programId: PropTypes.string,
		text: PropTypes.string.isRequired,
		programContent: PropTypes.string.isRequired,
		tooltipLink: PropTypes.shape({
			text: PropTypes.string.isRequired,
			href: PropTypes.string.isRequired,
			target: PropTypes.string,
			title: PropTypes.string
		})
	})),
	progress: PropTypes.arrayOf(PropTypes.shape({
		id: PropTypes.string,
		title: PropTypes.string,
		description: PropTypes.string,
		complete: PropTypes.bool
	}))
};

ListItem.defaultProps = {

};

export default ListItem;
