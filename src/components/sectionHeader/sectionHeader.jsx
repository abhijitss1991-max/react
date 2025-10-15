/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * This component is used to render section header.
 */

import React from 'react';
import PropTypes from 'prop-types';
import { Image } from 'react-bootstrap';

import './sectionHeader.less';

export const SectionHeader = (props) => {

    return (
        <div className={`sectionHeader
            ${(props.config.theme || 'theme-background-light')}
            text-${props.config.align}`}>
            {
                props.content.iconDetails && props.content.iconDetails.url
                    ?
                    <Image
                        className='sectionHeader-icon'
                        src={props.content.iconDetails.url}
                        alt={props.content.iconDetails.alt}
                        title={props.content.iconDetails.title} />
                    : ''
            }
            {
                props.content.text
                    ?
                    <h4
                        className='sectionHeader-text'>
                        {
                            props.htmlToReactParser.parse(
                                props.content.text
                            )
                        }
                    </h4>
                    : ''
            }
        </div >
    );
};

SectionHeader.propTypes = {
    config: PropTypes.shape({
        align: PropTypes.oneOf([
            'left',
            'center',
            'right'
        ]),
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
        iconDetails: PropTypes.shape({
            alt: PropTypes.string,
            title: PropTypes.string,
            url: PropTypes.string
        }),
        text: PropTypes.string
    })
};

SectionHeader.defaultProps = {};
