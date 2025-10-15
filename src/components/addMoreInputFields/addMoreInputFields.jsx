/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * This component is used to render a block on input field and a button which
 * upon getting clicked adds another row with same input fied and a button.
 */

import React from 'react';
import { Row, Col, Form } from 'react-bootstrap';
import Button from '@material-ui/core/Button';
import Input from '@material-ui/core/Input';
import InputLabel from '@material-ui/core/InputLabel';
import FormControl from '@material-ui/core/FormControl';

import './addMoreInputFields.less';

export const AddMoreInputFields = (props) => {

	const generateAddMoreInputField = () => {
		/**
		 * Field name is 'addMore'. should be different page wise or field wise.
		 */
		let fieldName = 'otherNames';
		if (props.currentPageIndex === 8) {
		/* istanbul ignore next */
			fieldName = 'householdMemberOtherNames';
		}
		return (
			props.meMyHouseholdFormData[fieldName].map((value, key) => {
				return (
					<Row key={`addMoreInput-otherName-${key}`}>
						<Form.Group
							as={Col}
							md={12}
						>
							<FormControl className={`d-flex flex-row ${props.columns.toString() === '1' ?/* istanbul ignore next */ 'col-md-6' : 'col-md-11'}`}>
								<InputLabel className='col-md-8 addMore-input' htmlFor={`${fieldName}${key}`}>{props.field.placeHolder}
								</InputLabel>
								<Input
									className='col-md-8 addMore-input'
									autoComplete='off'
									required={props.field.required}
									type='input'
									name={`${fieldName}${key}`}
									id={`${fieldName}${key}`}
									label={props.field.placeHolder}
									value={props.meMyHouseholdFormData[fieldName][key]}
									onChange={/* istanbul ignore next */(e) => props.handleChangeOtherNames(key, e.target.value, fieldName, props.field)}
								/>
								<Button variant="outlined" className='default addMore-button col-md-4'
									onClick={key !== 0 ? /* istanbul ignore next */() => props.removeThisInputField(key, fieldName) : props.meMyHouseholdFormData[fieldName][key] !== '' &&/* istanbul ignore next */ props.meMyHouseholdFormData[fieldName][props.meMyHouseholdFormData[fieldName].length - 1] !== '' ?
									 /* istanbul ignore next */() => props.addMoreInputFields(fieldName) :
									/* istanbul ignore next */() => { }}>{key !== 0 ? props.field.suffix : props.field.prefix}
								</Button>
							</FormControl>
						</Form.Group>
					</Row>
				);
			})
		);
	};

	return (
		<div className='addMore'>
			<h4 className='addMore-headline'>
				{props.htmlToReactParser.parse(props.field.fieldLabel)}
			</h4>
			<div className={`addMore-content theme-background-light-grey ${props.columns.toString() === '1' ?/* istanbul ignore next */ 'col-md-6' : 'col-md-11'}`}>
				{generateAddMoreInputField()}
			</div>
		</div>
	);
};
