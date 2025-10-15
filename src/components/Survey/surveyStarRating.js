import * as React from "react";
import Box from "@material-ui/core/Box";
import Rating from "@material-ui/lab/Rating";
import Typography from "@material-ui/core/Typography";
import { Button } from "react-bootstrap";

const SurveyStarRating = props => {

	const [value, setValue] = React.useState(0);
	const [disableButton, setdisableButton] = React.useState(true);
	/* istanbul ignore next */
	const handleSubmit = event => {
		const surveyData = {
			survey: {
				question: props && props.modalData && props.modalData[props.screenName].paragraph,
				rating: value
			},
			screenName: props.screenName
		};
		props.setSurveyStarRating(surveyData);
	};

	return (
		<Box
			sx={{
				"& > legend": { mt: 2 }
			}}
		>
			<Typography component="legend">
				{props && props.modalData && props.modalData[props.screenName].paragraph}
			</Typography>
			<Rating
				name="simple-controlled"
				value={value}
				onChange={(event, newValue) => {
					setValue(newValue);
					setdisableButton(false);
				}}
				size="large"
			/>
			<div className="surveyBtn">
				<Button className="btn btn-dark" variant="contained" type="button" onClick={handleSubmit} disabled={disableButton}>
					{props && props.modalData && props.modalData[props.screenName].primaryButton.text}
				</Button>
			</div>
		</Box>
	);
};

export default SurveyStarRating;
