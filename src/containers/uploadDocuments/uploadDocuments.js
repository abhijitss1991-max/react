
/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/*
 * File upload
 */

import React, { Component } from 'react';
import ReactAux from '../../hoc/reactAux/reactAux';

class UploadDocuments extends Component {

	render() {
		return (
			<ReactAux>
				<input type="file"></input>
			</ReactAux>
		);
	}
}

export default UploadDocuments;
