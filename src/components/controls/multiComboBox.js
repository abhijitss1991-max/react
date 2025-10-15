import React from "react";
import { FormGroup } from "react-bootstrap";
import Table from '@material-ui/core/Table';
import TableCell from '@material-ui/core/TableCell';
import TableContainer from '@material-ui/core/TableContainer';
import TableHead from '@material-ui/core/TableHead';
import TableRow from '@material-ui/core/TableRow';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import Checkbox from '@material-ui/core/Checkbox';
import "../componentStyle.css";

export default class MultiCombBOX extends React.Component {
    constructor(props) {
        super(props);
        this.errors = "";
        this.state = {
            memberList: [
                {
                    label: "one l",
                    value: "one l",
                    personNameIndex: 1
                },
                {
                    label: "Two l",
                    value: "Two l",
                    personNameIndex: 2
                },
                {
                    label: "three l",
                    value: "three l",
                    personNameIndex: 3
                },
            ]
        };
    }



    render() {
        return (
            <FormGroup>
                <div class="section-fields">
                    <div class="field field-type-table field-name-householdmemberprogram">
                        <div class="table-responsive">
                            <TableContainer className="">
                                <Table aria-label="simple table">
                                    <TableHead className="">
                                        <TableRow>
                                        <Checkbox color="primary"> {'Selelct all'}</Checkbox>
                                            {this.state.memberList &&
                                                this.state.memberList.map((f,index) => (                                                  
                                                    <TableCell className="tableHeadCellStyle" align="left">
                                                          <Checkbox color="primary" />
                                                        {f.label}</TableCell>
                                                ))}
                                        </TableRow>
                                    </TableHead>
                                </Table>
                            </TableContainer>
                        </div>
                    </div>
                </div>
            </FormGroup>
        );
    }
}


