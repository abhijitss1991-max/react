/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from "react";
import htmlToReact from "html-to-react";
import { Container, Row, Col } from "react-bootstrap";
import Slider from "react-slick";
import PropTypes from "prop-types";
import { Card } from "react-bootstrap";

import "./tile.less";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

class Tile extends React.Component {
  constructor(props) {
    super(props);
    this.renderSliderItem = this.renderSliderItem.bind(this);
    this.htmlToReactParser = new htmlToReact.Parser();
    this.renderSliderContent = this.renderSliderContent.bind(this);
    this.renderGlossarycontent = this.renderGlossarycontent.bind(this);
    //console.log("tile props:", this.props);
  }

  renderSliderContent(item, itemValue) {
    return (
      <div className='innerLinks'>
      {itemValue &&
      itemValue.map((element, key) => {
        return (
          <React.Fragment key={key}>
            {
              <p className="tileCarousel-program-options">
                <a style={{color: '#000'}} onClick={()=>this.props.tileLinkClick(item, element.tileId, element.value)} href="javascript:void(0)"><u>{this.htmlToReactParser.parse(element.tileLink)}</u></a>
              </p>
            }
          </React.Fragment>
        );
      })}
      </div>
    );
  }

  renderGlossarycontent(item, itemValue) {
    return (
      itemValue &&
      itemValue.map((element, key) => {
        return (
          <React.Fragment key={key}>
            {
              <p className="Glossary-options">
                <a style={{color: '#000'}} onClick={()=>this.props.tileLinkClick(item, element.tileId, element.value)} href="javascript:void(0)"><u>{this.htmlToReactParser.parse(element.tileLink)}</u></a>
              </p>
            }
          </React.Fragment>
        );
      })
    );
  }

  renderSliderItem(key, item) {
    return (
        // <div key={key}  onClick={()=>this.props.ontileclick(item)} >
        <div key={key} >
          {item.iconDetails.url ? (
            <img
              className={item.iconDetails.className}
              src={item.iconDetails.url}
              alt={item.iconDetails.alt}
              title={item.iconDetails.title}
            />
          ) : (
            ""
          )}
          {item.text ? (
            <p
              className="tileCarousel-program-headline
					text-truncate mb-0"
            >
              {this.htmlToReactParser.parse(item.text)}
            </p>
          ) : (
            ""
          )}
          {item.text != "GLOSSARY"
            ? this.renderSliderContent(item, item.VALUES)
            : this.renderGlossarycontent(item, item.VALUES)}
        </div>
    );
  }

  render() {
    const settings = {
      adaptiveHeight: true,
      draggable: true,
      slidesToShow: 4,
      slidesToScroll: 1,
      initialSlide: 0,
      autoplay: false,
      lazyLoad: "progressive",
      arrows: true,
      infinite: false,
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
        className={`tileCarousel
			${this.props.config.theme || "theme-background-grey"}`}
      >
        <Row>
          <Col lg={12} md={12} sm={12} className="add-mrgn-btm">
            <Row className="desktop-tile-block">
              {Object.entries(this.props.content.items).map(([key, value]) => {
                return(
                  <Col lg={3} md={4} sm={12} className="dektop-tiles">
                  {this.renderSliderItem(key, value)}
                  </Col>
                )
              })}
            </Row>
            {/* <Slider {...settings} className="d-lg-none d-flex">
              {Object.entries(this.props.content.items).map(([key, value]) => {
                return this.renderSliderItem(key, value);
              })}
            </Slider> */}
          </Col>
        </Row>
      </Container>
    );
  }
}

// ProgramCarousel.propTypes = {
// 	config: PropTypes.shape({
// 		id: PropTypes.string,
// 		theme: PropTypes.oneOf([
// 			'theme-background-dark',
// 			'theme-background-light',
// 			'theme-background-light-grey',
// 			'theme-background-grey',
// 			'theme-background-dark-grey'
// 		]),
// 		height: PropTypes.oneOf(['short', 'tall']),
// 		align: PropTypes.oneOf(['right', 'center', 'left']).isRequired
// 	}),
// 	content: PropTypes.shape({
// 		headline: PropTypes.shape({
// 			text: PropTypes.string.isRequired
// 		}).isRequired,
// 		programs: PropTypes.arrayOf(
// 			PropTypes.shape({
// 				text: PropTypes.string.isRequired,
// 				iconDetails: PropTypes.shape({
// 					className: PropTypes.string.isRequired,
// 					url: PropTypes.string.isRequired,
// 					alt: PropTypes.string,
// 					title: PropTypes.string.isRequired
// 				})
// 			})
// 		).isRequired
// 	}),
// 	className: PropTypes.string
// };

export default Tile;
