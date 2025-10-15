
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import htmlToReact from 'html-to-react';
import { Container, Row, Col } from 'react-bootstrap';
import Slider from 'react-slick';
import PropTypes from 'prop-types';

import './programCarousel.less';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

class ProgramCarousel extends React.Component {
	constructor(props) {
		super(props);
		this.renderSliderItem = this.renderSliderItem.bind(this);
		this.htmlToReactParser = new htmlToReact.Parser();
		//console.log("program carousel :",this.props)
	}

	renderSliderItem(key, item) {
		return (
			<div key={key}>
				{item.iconDetails.url ? <img
					className={item.iconDetails.className}
					src={item.iconDetails.url}
					alt={item.iconDetails.alt}
					title={item.iconDetails.title}
				/> : ''}
				{item.text ? <p
					className='programCarousel-program-headline
					text-truncate mb-0'>
					{this.htmlToReactParser.parse(item.text)}
				</p> : ''}
			</div>
		);
	}

	render() {
		const settings = {
			adaptiveHeight: true,
			draggable: true,
			slidesToShow: 6,
			slidesToScroll: 1,
			initialSlide: 0,
			autoplay: false,
			lazyLoad: 'progressive',
			arrows: true,
			infinite: true,
			autoplaySpeed: 2000,
			speed: 2000,
			pauseOnFocus: true,
			pauseOnHover: true,
			responsive: [
				{
					breakpoint: 1024,
					settings: {
						slidesToShow: 3,
						slidesToScroll: 1
					}
				},
				{
					breakpoint: 600,
					settings: {
						slidesToShow: 2,
						slidesToScroll: 1
					}
				},
				{
					breakpoint: 480,
					settings: {
						slidesToShow: 1,
						slidesToScroll: 1
					}
				}
			]
		};
		return (
			<Container
				id={`${this.props.config.id}`}
				className={`programCarousel
			${(this.props.config.theme || 'theme-background-grey')}
			${this.props.className} py-4`}>
				<Row>
					<Col lg={12} md={12} sm={12}>
						<h3
							className='programCarousel-headline mb-5'>
							{this.props.content.headline.text}
						</h3>
						<Slider {...settings}>
							{Object.entries(this.props.content.programs)
								.map(([key, value]) => {
									return (
										this.renderSliderItem(key, value)
									);
								})}
						</Slider>
					</Col>
				</Row>
			</Container>
		);
	}
}

ProgramCarousel.propTypes = {
	config: PropTypes.shape({
		id: PropTypes.string,
		theme: PropTypes.oneOf([
			'theme-background-dark',
			'theme-background-light',
			'theme-background-light-grey',
			'theme-background-grey',
			'theme-background-dark-grey'
		]),
		height: PropTypes.oneOf(['short', 'tall']),
		align: PropTypes.oneOf(['right', 'center', 'left']).isRequired
	}),
	content: PropTypes.shape({
		headline: PropTypes.shape({
			text: PropTypes.string.isRequired
		}).isRequired,
		programs: PropTypes.arrayOf(
			PropTypes.shape({
				text: PropTypes.string.isRequired,
				iconDetails: PropTypes.shape({
					className: PropTypes.string.isRequired,
					url: PropTypes.string.isRequired,
					alt: PropTypes.string,
					title: PropTypes.string.isRequired
				})
			})
		).isRequired
	}),
	className: PropTypes.string
};

ProgramCarousel.defaultProps = {
	config: {
		id: '',
		align: 'center',
		theme: 'theme-background-grey',
		height: 'short'
	},
	content: {
		headline: {
			text: 'Learn about other programs'
		},
		programs: [{
			text: 'State Federal Health<br/>Insurance Marketplace',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'State Federal Health Insurance Marketplace',
				title: 'State Federal Health Insurance Marketplace'
			}
		}, {
			text: 'Help with<br/>Child Care',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Help with Child Care',
				title: 'Help with Child Care'
			}
		}, {
			text: 'Adult<br/>Day Care',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Adult Day Care',
				title: 'Adult Day Care'
			}
		}, {
			text: 'Educational<br/>Assistance',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Educational Assistance',
				title: 'Educational Assistance'
			}
		},{
			text: 'Employment<br/>Services',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Employment Services',
				title: 'Employment Services'
			}
		}, {
			text: 'Legal<br/>Help',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Legal Help',
				title: 'Legal Help'
			}
		}, {
			text: 'State Federal Health<br/>Insurance Marketplace',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'State Federal Health Insurance Marketplace',
				title: 'State Federal Health Insurance Marketplace'
			}
		}, {
			text: 'Help with<br/>Child Care',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Help with Child Care',
				title: 'Help with Child Care'
			}
		}, {
			text: 'Adult<br/>Day Care',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Adult Day Care',
				title: 'Adult Day Care'
			}
		}, {
			text: 'Educational<br/>Assistance',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Educational Assistance',
				title: 'Educational Assistance'
			}
		}, {
			text: 'Employment<br/>Services',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Employment Services',
				title: 'Employment Services'
			}
		}, {
			text: 'Legal<br/>Help',
			iconDetails: {
				className: 'programCarousel-image',
				url: '',
				altText: 'Legal Help',
				title: 'Legal Help'
			}
		}]
	},
	className: ''
};

export default ProgramCarousel;
