/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
import React from 'react';
import PropTypes from 'prop-types';
import htmlToReact from 'html-to-react';
import ReactCollapsingTable from 'react-collapsing-table';

import './customDataTable.less';

const CustomDataTable = (props) => {
	const { table, componentState, elem } = props;
	const { retrieveData } = componentState;
	const { headers, tbody } = table;
	const htmlToReactParser = new htmlToReact.Parser();
	const icons = {
		openRow: <div className="plus-button"></div>,
		closeRow: <div className="minus-button"></div>
	};
	const householdMemberTableInfoArr = ['householdMemberRelationshipInfo', 'householdMemberProgramInfo'];
	let householdMemberTableInfo = [];
	if (retrieveData && householdMemberTableInfoArr.includes(elem.name)) {
		const householdMembersGroupQuestionaireInfo = retrieveData.householdMembersGroupQuestionaireInfo;
		householdMemberTableInfo = householdMembersGroupQuestionaireInfo ? householdMembersGroupQuestionaireInfo[elem.name] : [];
	}
	let columns = [];
	const rows = [];
	if (headers && headers.length) {
		columns = headers.map((header, i) => {
			if (header.fieldType === 'label') {
				return {
					accessor: header.fieldName,
					label: header.fieldValue,
					priorityLevel: (i + 1),
					position: (i + 1),
					minWidth: (i < 2) ? 240 : ((i === 2) ? 270 : 180),
					sortable: false
				};
			}
		});
	}
/* istanbul ignore next */
	const getFieldName = (name) => {
		const fields = tbody[0].fields;
		if (fields) {
			const field = fields.filter(field => field.fieldName === name);
			return field.length ? field[0].fieldLabel : '';
		}
		return '';
	};

	if (householdMemberTableInfo && householdMemberTableInfo.length) {
		householdMemberTableInfo.map((relationshipInfo) => {
			const field = {};
			let isAppliedProgramVal = 0;
			columns.forEach((column) => {
			/* istanbul ignore if */
				if (column.accessor === 'appliedProgram') {
					const fieldNameArr = ['healthcareInd', 'snapInd', 'tanfInd'];
					const fieldValArr = [];
					fieldNameArr.forEach((fieldKey) => {
						const fieldVal = relationshipInfo[fieldKey].toUpperCase() === 'YES' ? getFieldName(fieldKey) : '';
						if (fieldVal)
							fieldValArr.push(fieldVal);
					});
					if (!fieldValArr.length) isAppliedProgramVal++;
					field[column.accessor] = fieldValArr.length ? htmlToReactParser.parse(fieldValArr.join(', ')) : '';
				} else {
					const accessor = relationshipInfo[column.accessor] ? relationshipInfo[column.accessor] : '';
					field[column.accessor] = relationshipInfo[column.accessor] ? htmlToReactParser.parse(accessor) : '';
				}
			});
			if (!isAppliedProgramVal)
				rows.push(field);
		});
	}

	return <ReactCollapsingTable rows={rows} columns={columns}
		icons={icons}
		rowSize={(props.componentState && props.componentState.householdSaveData && props.componentState.householdSaveData.applicationState && props.componentState.householdSaveData.applicationState.meMyHouseholdFormData && props.componentState.householdSaveData.applicationState.meMyHouseholdFormData.sizeOfHouseholdExcludingYou) ? props.componentState.householdSaveData.applicationState.meMyHouseholdFormData.sizeOfHouseholdExcludingYou : 30}
		minRows={0} />;
};

CustomDataTable.propTypes = {
	componentState: PropTypes.object,
	fieldType: PropTypes.string,
	fieldName: PropTypes.string,
	fieldLabel: PropTypes.string,
	fieldValue: PropTypes.string,
	subFields: PropTypes.arrayOf(
		PropTypes.shape({
			id: PropTypes.string,
			name: PropTypes.string,
			fields: PropTypes.arrayOf(
				PropTypes.shape({
					fieldType: PropTypes.string,
					fieldName: PropTypes.string,
					fieldLabel: PropTypes.string,
					fieldValue: PropTypes.string
				})
			)
		})
	),
	table: PropTypes.shape({
		headers: PropTypes.arrayOf(
			PropTypes.shape({
				fieldType: PropTypes.string,
				fieldName: PropTypes.string,
				fieldLabel: PropTypes.string,
				fieldValue: PropTypes.string
			})
		),
		tbody: PropTypes.arrayOf(
			PropTypes.shape({
				id: PropTypes.string,
				fields: PropTypes.arrayOf(
					PropTypes.shape({
						fieldType: PropTypes.string,
						fieldName: PropTypes.string,
						fieldLabel: PropTypes.string,
						fieldValue: PropTypes.string
					})
				)
			})
		)
	}),
	elem: PropTypes.shape({
		id: PropTypes.string,
		name: PropTypes.string,
		headline: PropTypes.shape({
			text: PropTypes.string,
			link: PropTypes.shape({
				id: PropTypes.string,
				name: PropTypes.string,
				href: PropTypes.string,
				text: PropTypes.string.isRequired,
				target: PropTypes.string,
				iconDetails: PropTypes.shape({
					url: PropTypes.string,
					altText: PropTypes.string
				})
			})
		}),
		fields: PropTypes.arrayOf(
			PropTypes.shape({
				fieldType: PropTypes.string,
				fieldName: PropTypes.string,
				fieldLabel: PropTypes.string,
				fieldValue: PropTypes.string,
				subFields: PropTypes.arrayOf(
					PropTypes.shape({
						id: PropTypes.string,
						name: PropTypes.string,
						fields: PropTypes.arrayOf(
							PropTypes.shape({
								fieldType: PropTypes.string,
								fieldName: PropTypes.string,
								fieldLabel: PropTypes.string,
								fieldValue: PropTypes.string,
								textAlign: PropTypes.string
							})
						)
					})
				),
				table: PropTypes.shape({
					headers: PropTypes.arrayOf(
						PropTypes.shape({
							fieldType: PropTypes.string,
							fieldName: PropTypes.string,
							fieldLabel: PropTypes.string,
							fieldValue: PropTypes.string
						})
					),
					tbody: PropTypes.arrayOf(
						PropTypes.shape({
							id: PropTypes.string,
							fields: PropTypes.arrayOf(
								PropTypes.shape({
									fieldType: PropTypes.string,
									fieldName: PropTypes.string,
									fieldLabel: PropTypes.string,
									fieldValue: PropTypes.string
								})
							)
						})
					)
				})
			})
		)
	})
};
export default CustomDataTable;
