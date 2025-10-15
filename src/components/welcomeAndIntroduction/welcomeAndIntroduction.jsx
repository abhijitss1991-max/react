import React, { Component } from 'react';
import PropTypes from 'prop-types';
import {
	Row,
	Col,
	Card,
	Button
} from 'react-bootstrap';

import Banner from '../banner/banner';
import ListItem from '../listItem/listItem';

import './welcomeAndIntroduction.less';
import {getIntroductionPageBasedOnLang} from "../../containers/wizard/moduleLevelJSONs/income/customControlJSONs/ccIncomeJson"
import {getPageContent} from "../../containers/wizard/moduleLevelJSONs/expensesAndDeductions/expenseAndDeductionIntro"
import {getHealthInsurancePageContent} from "../../containers/wizard/moduleLevelJSONs/healthInsuranceInformation/healthInsuranceInfoIntro"
import {getResourcesPageContent} from "../../containers/wizard/moduleLevelJSONs/resources/ResourcesIntro";
import {getAdditionalInformationPageContent} from "../../containers/wizard/moduleLevelJSONs/additionalInformation/additionalInformationIntro";
import {getEducationAndTrainingPageContent} from "../../containers/wizard/moduleLevelJSONs/educationAndTraining/educationAndTrainingIntro";
class WelcomeAndIntroduction extends Component {
	constructor(props) {
		super(props);
		this.modalButton = null;
	}

	render() {
		/* istanbul ignore next */
		if(this.props && this.props.fields && this.props.fields.length>0 && this.props.fields[0].category){
			this.getLangValue = getIntroductionPageBasedOnLang(this.props.fields[0].category)
			if(this.props.fields[0].category === "expensesAndDeductions"){
				this.getLangValue = getPageContent();
			} else if(this.props.fields[0].category === "healthInsuranceInformations"){
				this.getLangValue = getHealthInsurancePageContent();
			} else if(this.props.fields[0].category === "resources"){
				this.getLangValue = getResourcesPageContent();
			} else if(this.props.fields[0].category === "additionalInformation"){
				this.getLangValue = getAdditionalInformationPageContent();
			} else if(this.props.fields[0].category === "educationandTraining"){
				this.getLangValue = getEducationAndTrainingPageContent();
			}
		}
		const {config, content} = this.props && this.props.fields && this.props.fields.length>0 && this.props.fields[0].introductionPage === true ? this.getLangValue : this.props
		return (
			<div
				className={`welcome-and-introduction-container
				${config.theme || 'theme-background-light-grey'}`}
				id={config.id || 'welcomeAndIntroduction'}>
				<Row>
					<Col md={{span: 8, offset: 2}}>
						<p className="text-center headline"
							dangerouslySetInnerHTML={
								{__html: (content.headline.text || '')}
							}/>
						<Card>
							<Banner
								{...content.banner}
								noBorder={true}/>
							<Card.Body>
								<ul>
									{content.instructions
										.map((item, i) => {
											return <ListItem
												key={
													`list-item-${i}-${item.id}`
												}
												{...item}/>;
										})
									}
								</ul>

								{content.primaryButton ?
									<div className="d-flex justify-content-center mb-5">
										<Button variant="dark"
										ref={(el) => this.modalButton = el}
										target={`${content.primaryButton.target}`}
										id={content.primaryButton.id}
										href={content.primaryButton.href}
											onClick={/* istanbul ignore next */() => this.props.onButtonClick()}>
											{content.primaryButton.text.toUpperCase()}
										</Button>
									</div> : ''}
							</Card.Body>
						</Card>
					</Col>
				</Row>

			</div>
		);
	}
}

WelcomeAndIntroduction.propTypes = {
	config: PropTypes.shape({
		id: PropTypes.string,
		align: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		])
	}),
	content: PropTypes.shape({
		headline: PropTypes.shape({
			text: PropTypes.string.isRequired
		}),
		banner: PropTypes.shape({
			config: PropTypes.shape({
				id: PropTypes.string,
				bannerImage: PropTypes.shape({
					url: PropTypes.string.isRequired,
					alt: PropTypes.string.isRequired,
					title: PropTypes.string.isRequired
				}).isRequired,
				theme: PropTypes.oneOf([
					'theme-background-dark',
					'theme-background-light',
					'theme-background-light-grey',
					'theme-background-grey',
					'theme-background-dark-grey'
				]),
				height: PropTypes.oneOf(['short', 'tall']),
				align: PropTypes.oneOf(['right', 'left']).isRequired
			}),
			content: PropTypes.shape({
				headline: PropTypes.shape({
					text: PropTypes.string.isRequired
				}).isRequired,
				paragraph: PropTypes.shape({
					text: PropTypes.string.isRequired
				})
			})
		}),
		instructions: PropTypes.arrayOf(PropTypes.shape({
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
		})),
		primaryButton: PropTypes.shape({
			href: PropTypes.string.isRequired,
			text: PropTypes.string.isRequired,
			id: PropTypes.string,
			target: PropTypes.oneOf(['_self', '_blank', ''])
		})
	}),
	onButtonClick: PropTypes.func
};

WelcomeAndIntroduction.defaultProps = {
	config: {
		id: 'welcomeAndIntroduction',
		align: 'center',
		theme: 'theme-background-light-grey'
	},
	content: {
		headline: {
			text: '<strong>Welcome</strong> and <strong>Introductions</strong>'
		},
		banner: {
			config: {
				id: 'welcomeAndIntroductionBanner',
				bannerImage: {
					url: '/src/resources/images/small_banner.jpg',
					alt: 'Banner Image',
					title: 'Banner Image'
				},
				theme: 'theme-background-dark-grey',
				height: 'short',
				align: 'left'
			},
			content: {
				headline: {
					text: 'Before you begin application here are <strong>a few things you need to know.</strong>'
				},
				paragraph: {
					text: ''
				}
			}
		},
		instructions: [
			{
				id: '1',
				headline: {
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.',
					links: {}
				},
				video: {

				},
				programs: [],
				progress: []
			},
			{
				id: '2',
				headline: {
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book, click here.',
					links: {
						id: '1',
						text: 'click here',
						href: 'https://google.com',
						target: '_blank'
					},
					iconDetails: {
						url: '/src/resources/images/document.png',
						altText: 'List of Documents',
						title: 'List of Documents'
					}
				},
				video: {

				},
				programs: [],
				progress: []
			},
			{
				id: '3',
				headline: {
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
					links: {}
				},
				video: {
					title: '',
					paragraph: '',
					closeLink: {
						image_url: '/src/resources/images/modal_close.png',
						altText: 'Close Modal',
						title: ''
					},
					url: '/src/resources/videos/instruction_video.mp4',
					autoPlay: false,
					muted: true,
					thumbnail: {
						url: '/src/resources/images/welcome_introduction_video_thumbnail.png',
						altText: 'Video Thumbnail'
					}
				},
				programs: [],
				progress: []
			},
			{
				id: '4',
				headline: {
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
					links: []
				},
				video: {},
				programs: [
					{
						id: '1',
						programId: 'P01',
						text: 'Health Coverage',
						programContent: 'Federal and State programs that help pay for health care costs',
						tooltipLink: {
							text: 'Learn More',
							href: 'http://dhhs.ne.gov/Pages/Medicaid-Eligibility.aspx',
							target: '_blank',
							title: 'Health Coverage'
						}
					},
					{
						id: '2',
						programId: 'P02',
						text: 'Emergency Cash Assistance',
						programContent: 'Temporary Assistance for Needy Families',
						tooltipLink: {
							text: 'Learn More',
							href: 'http://dhhs.ne.gov/Pages/TANF.aspx',
							target: '_blank',
							title: 'Emergency Cash Assistance'
						}
					},
					{
						id: '3',
						programId: 'P03',
						text: 'Help Paying For Food',
						programContent: 'Supplemental Nutrition Assistance Program',
						tooltipLink: {
							text: 'Learn More',
							href: 'http://dhhs.ne.gov/Pages/SNAP.aspx',
							target: '_blank',
							title: 'Help Paying For Food'
						}
					}
				]
			},
			{
				id: '5',
				headline: {
					text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry.',
					links: {}
				},
				video: {

				},
				programs: [],
				progress: [
					{
						id: '1',
						title: 'In Progress',
						description: 'It will turn green when you complete that section.',
						complete: false
					},
					{
						id: '2',
						title: 'Section Completed',
						description: 'If you have to go back and edit information in any section the bar will turn amber again until you have completed your changes, then it will again turn green.',
						complete: true
					}
				]
			}
		],
		primaryButton: {
			id: '1',
			href: '#',
			text: 'BEGIN APPLICATION',
			target: '_blank'
		}
	}
};

export default WelcomeAndIntroduction;
