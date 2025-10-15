import React from "react";
import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel";
import Button from "@material-ui/core/Button";
import Input from "@material-ui/core/Input";
import Storage from "../../../../utils/storage";
import { getAddMoreBasedOnLang } from "../../../../containers/wizard/moduleLevelJSONs/meAndMyHousehold/customControlJSONs/ccLangBasedJSON";
export const WizardContext = React.createContext();

export default class AddMore extends React.Component {
	constructor(props) {
		super(props);
		this.errors = "";
		this.state = { otherNames: this.props.ivalue };
		this.langCode = Storage.getItem("defaultLangCode");
	}

	onAddrowValueChange = e => {
		this.setState({[e.target.name]: e.target.value},
			() => {
				this.props.customControlOnChange(this.state.otherNames, this.props.id);
			}
		);
	};

	shouldComponentUpdate(nextProps) {
		// Rendering the component only if
		// passed props value is changed
		//debugger;
		var newLangCode = Storage.getItem("defaultLangCode");
		if (nextProps.ivalue !== this.props.ivalue || this.langCode !== newLangCode) {
			this.langCode = newLangCode;
			return true;
		} else {
			return false;
		}
	}

	render() {
		const { label, onClick } = this.props;
		this.mockAddMoreJson = getAddMoreBasedOnLang();
		return (
			<div class="row addName">
				<div class="col-md-8">
					<FormControl fullWidth>
						<InputLabel htmlFor={this.props.id + "-0"}>
							{this.mockAddMoreJson.enterName}
						</InputLabel>
						<Input
							type="text"
							name="otherNames"
							id={this.props.id + "-0"}
							inputProps={{ maxLength: 50 }}
							value={this.props.ivalue || ""}
							onChange={e => {
								this.onAddrowValueChange(e);
							}}
							onFocus={e => {
								e.target.selectionStart = this.cursor;
							}}
						/>
					</FormControl>
				</div>
				<div class="col-md-4">
					{this.props.fields.length > 1 && this.props.fIndex > 0 ? (
						<Button
							variant="outlined"
							title="Remove Button"
							className="addMoreButton"
							onClick={this.props.onRemoveCC}
						>
							{this.mockAddMoreJson.removeBtn}
						</Button>
					) : (
						<Button
							variant="outlined"
							title="Add Button"
							className="addMoreButton"
							onClick={this.props.onAddMember}
						>
							{this.mockAddMoreJson.addMoreBtn}
						</Button>
					)}
				</div>
			</div>
		);
	}
}
