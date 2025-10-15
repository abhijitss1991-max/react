import * as React from "react";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";
import Button from "@material-ui/core/Button";

const SurveyRadioRating = props => {

	const [radioValue, setRadioValue] = React.useState([]);
	const [disableButton, setdisableButton] = React.useState(true);
	/* istanbul ignore next */
	function handleRadioChange(event, question) {
		let surveyObj = { question, rating: event.target.value };
		setRadioValue(oldArray => [...oldArray, surveyObj]);
		setdisableButton(false)
	}

	const handleSubmit = event => {
		event.preventDefault();

		const surveyData = {
			radioValue,
			screenName: props.screenName
		};

		props.setSurveyRadioRating(surveyData);
	};

	return (
		<form id="surveyRadio" onSubmit={handleSubmit}>
			<FormControl component="fieldset">
				{props &&
					props.modalData.questions.map((que, index) => {
						return (
							<div className="radio-survey-modal" id={`question-${index}`}>
								<FormLabel component="legend">
									{que.paragraph}
								</FormLabel>
								<div className="custom-radio">
									<RadioGroup
										row
										aria-label="Rating"
										name="Rating"
										onChange={e =>
											handleRadioChange(
												e,
												que.paragraph
											)
										}
									>
										<div className="survey-prompt-radio">
											{que.field.options.map(opt => (
												<FormControlLabel
													value={
														opt.value
													}
													control={
														<Radio />
													}
													label={opt.text}
													labelPlacement="bottom"
												/>
											))}
										</div>
									</RadioGroup>
								</div>
							</div>
						);
					})}

				<div className="surveyBtn">
					<Button variant="contained" className="btn btn-dark" type="submit" disabled={disableButton}>
						{props.modalData.button.text}
					</Button>
				</div>
			</FormControl>
		</form>
	);
};

export default SurveyRadioRating;
