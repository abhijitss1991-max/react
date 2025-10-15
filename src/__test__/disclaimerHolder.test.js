/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import '../matchMedia.mock';
import { render } from '@testing-library/react';
import Enzyme from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import DisclaimerHolder from '../components/disclaimerHolder/disclaimerHolder';

Enzyme.configure({
	adapter: new Adapter(),
	disableLifecycleMethods: true
});
const disclaimerHolderData = {
	fieldType: 'disclaimer',
	fieldName: 'disclaimerDetails',
	fieldLabel: 'Details',
	fieldValue: '',
	table: null,
	disclaimerFields: [
		{
			id: '101',
			name: 'detailsSubField 1',
			fields: [
				{
					fieldType: 'label',
					fieldName: 'member1Details',
					fieldLabel: '<span class="details-label">Member 1:</span> John Smith Jr - 011-03-0111',
					fieldValue: '',
					textAlign: 'left'
				},
				{
					fieldType: 'label',
					fieldName: 'member2Details',
					fieldLabel: '<span class="details-label">Member 2:</span> John Smith Sr - 011-00-8760',
					fieldValue: '',
					textAlign: 'left'
				}
			]
		}
	],
	subFields: []
};

describe('DisclaimerHolder Component Testing: ', () => {
	test('DisclaimerHolder Component should have all the required props',
		() => {
			render(
				<DisclaimerHolder
					key={1}
					fieldIndex={1}
					{...disclaimerHolderData}
				/>
			);
		});
});
