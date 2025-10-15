/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * This component is used to render legal text.
 */

import React from 'react';
import PropTypes from 'prop-types';
import { Form } from 'react-bootstrap';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';

import './legalField.less';

export const Legal = (props) => {
/* istanbul ignore next */
    return (
        <Form.Group
            key={`legal-field-${props.id}`}
            className={props.fieldType}>
            <FormControl className='col-md-12'>
                <h4 className='legal-headline'>
                    {props.htmlToReactParser.parse(props.fieldLabel)}
                </h4>
                <InputLabel className='legal-content' htmlFor={props.name}>
                    {props.htmlToReactParser.parse(props.placeHolder)}
                </InputLabel>
            </FormControl>
        </Form.Group>
    );
};

Legal.propTypes = {

};

Legal.defaultProps = {};
