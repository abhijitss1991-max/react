import * as React from "react";
import Radio from "@material-ui/core/Radio";
import RadioGroup from "@material-ui/core/RadioGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import FormControl from "@material-ui/core/FormControl";
import FormLabel from "@material-ui/core/FormLabel";
import Button from "@material-ui/core/Button";
import { Typography } from "@material-ui/core";

const SurveyPrompt = props => {

	const [promptValue, setPromptValue] = React.useState("");
	const [disableButton, setdisableButton] = React.useState(true);

	const handleRadioChange = event => {
		setPromptValue(event.target.value);
		setdisableButton(false)
	};

	const handleSubmit = event => {
		event.preventDefault();
		props.setSurveyPrompt(promptValue);
	};

	return (
		<form id="surveyPromptForm" onSubmit={handleSubmit}>
			<FormControl component="fieldset">
				<Typography component="legend">{props.modalData.title}</Typography>
				<div className="custom-radio">
					<RadioGroup
						row
						aria-label="promptModal"
						name="prompt"
						value={promptValue}
						onChange={handleRadioChange}
						id="surveyPromptId"
					>
						<div className="survey-prompt-radio">
							{props.modalData.field.options.map(opt => (
								<FormControlLabel
									value={opt.value}
									control={<Radio />}
									label={opt.text}
									labelPlacement="right"
								/>
							))}
						</div>
					</RadioGroup>
				</div>
				<div className="surveyBtn">
					<Button className="btn btn-dark" variant="contained" type="submit" disabled={disableButton}>
						{props.modalData.primaryButton.text}
					</Button>
				</div>
			</FormControl>
		</form>
	);
};

export default SurveyPrompt;
