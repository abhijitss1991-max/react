import JSONSteps from './appealJSONSteps';
//import JSONSteps from './jsonSteps';

export const getSteps = () => {

	var steps = null;
	if (JSONSteps.steps != null) {
		steps = JSONSteps.steps;
	}
	else {
		steps = this.props.steps
	}

	return steps;
}


export const getField = (id, currentStepIndex) => {

	var sid = id.split(".").slice(0, 2).join(".");;
	var steps = getSteps();
	var section = steps[currentStepIndex].sections.filter(
		(x) => x.id == sid
	)[0];

	var field = section && section.fields && section.fields.filter((x) => x.id == id)[0];

	return field;
}

export const getFieldFromSub = (id, currentStepIndex) => {

	var sid = id.split(".").slice(0, 2).join(".");
	var fid = id.split(".").slice(0, 3).join(".");
	var section = getSteps()[currentStepIndex].sections.filter(
		(x) => x.id == sid
	)[0];

	var field = section.fields.filter((x) => x.id == fid)[0];

	return field;
}

export const getFieldValue = (id) => {

	var section = getSection(id);
	var currfield = null;
	section.fields.forEach((field) => {

		if (field.id === id) {
			currfield = field;
			return;
		}
	});

	var returnvalue = null;

	if (currfield && currfield.currentValue)
		returnvalue = currfield.currentValue;

	return returnvalue;
}


export const getSection = (id) => {

	var sid = id.split(".").slice(0, 2).join(".");

	var steps = getSteps();

	var currsection = null;

	steps.forEach((step) => {

		step.sections.forEach((section) => {

			if (section.id == sid) {

				currsection = section;
				return;

			}
		})
	});


	return currsection;

}


export const setField = (id, val, currentStepIndex) => {

	var sid = id.split(".").slice(0, 2).join(".");;

	var section = getSteps()[currentStepIndex].sections.filter(
		(x) => x.id == sid
	)[0];

	var field = section.fields.filter((x) => x.id == id)[0];

	field.currentValue = val;

	return field;
}


export const getSubField = (id, sfId, currentStepIndex) => {
	// var interval =  setInterval( () => {
	// 	var field = getField(id, currentStepIndex);
	// 	if(field !== null) { 
	// 		clearInterval(interval);
	// 		var subField = null;
	// 		if (field.subFields) {
	// 			subField = field.subFields.filter(x => x.id === sfId)[0];
	// 		}
			
	// 		return subField;
	// 	}
	// },500)
	
	var field = getField(id, currentStepIndex);

	var subField = null;
	if (field.subFields) {
		subField = field.subFields.filter(x => x.id === sfId)[0];
	}

	return subField;
	
}



export const setSubField = (id, sfId, val, currentStepIndex) => {

	var field = getField(id, currentStepIndex);
	
	var subField = null;
		if (field.subFields) {
			subField = field.subFields.filter(x => x.id === sfId)[0];
			subField.currentValue = val;
		}

		return subField;
}


export const isFieldType = (val) => {
	var year_regex = /^(19|20)\d{2}$/;
	if ((val != null && typeof val.getMonth === "function") || (year_regex.test(val)))
		return "Date";
}


