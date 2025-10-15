/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * This component is used to render disclaimer text.
 */

import React from 'react';
import PropTypes from 'prop-types';
import { Image } from 'react-bootstrap';

import './disclaimer.less';

export const Disclaimer = (props) => {
    return (
        <div className={`disclaimer
            text-${props.textAlign}`}>
            {
                props.fieldLabel
                    ?
                    <p
                        className='disclaimer-text'>
                        {
                            props.htmlToReactParser.parse(
                                props.fieldLabel
                            )
                        }
                    </p>
                    : ''
            }
        </div >
    );
};

Disclaimer.propTypes = {

};

Disclaimer.defaultProps = {};
