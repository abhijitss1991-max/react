/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import { Form, ProgressBar } from 'react-bootstrap';
import PropTypes from 'prop-types';

import './passwordStrengthProgressBar.less';

const PasswordStrengthProgressBar = (props) =>{
	const {
		item,
		passwordStrength,
		passwordStrengthProgress
	} = props;

	const getLabel = (key) => {
		if(key.toLowerCase() === 'strong'){
			return item.prefix;
		}else if(key.toLowerCase() === 'weak'){
			return item.suffix;
		}
	};

	return(
		<React.Fragment>
			<div className="d-flex justify-content-between">
				<Form.Label>
					{item.fieldLabel}
				</Form.Label>
				<Form.Label className={`strength-${passwordStrength.toLowerCase()}`}>
					{getLabel(passwordStrength)}
					<span className="d-none">{item.fieldLabel}</span>
				</Form.Label>
			</div>
			<ProgressBar
				className={`progressbar progress-${passwordStrength.toLowerCase()}`}
				now={passwordStrengthProgress}
			/>
		</React.Fragment>
	);
};

PasswordStrengthProgressBar.propTypes = {
	index: PropTypes.number,
	passwordStrengthProgress: PropTypes.number,
	passwordStrength: PropTypes.string,
	item: PropTypes.shape({
		id: PropTypes.string,
		name: PropTypes.string,
		fieldLabel: PropTypes.string,
		prefix: PropTypes.string,
		suffix: PropTypes.string
	})
};

export default PasswordStrengthProgressBar;
