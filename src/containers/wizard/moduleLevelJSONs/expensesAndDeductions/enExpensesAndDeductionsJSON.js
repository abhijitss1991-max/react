const enExpensesAndDeductionsData = {
    module: {
        "id": "3",
        "value": "expense-deduction",
        "title": "Expenses and Deductions",
        "name": "Expenses",
        "progressBar": true,
    },
    steps: [
        {
            "name": "introductionPage",
            "id": "22",
            "sections": [
                {
                    "name": "ExpensesAndDeductionsStartPage",
                    "id": "22.1",
                    "fields": [
                        {
                            "name": "expensesAndDeductions",
                            "component": "welcomeAndIntroduction",
                            "id": "22.1.1",
                            "style": {
                                "class": "",
                                "colWidth": "12"
                            },
                            "introductionPage": true,
                            "category": "expensesAndDeductions"
                        }
                    ],
                    "styleName": "incomePage",
                }
            ],
            "ShouldBeRendered": true
        },
        {
            "name": "ExpensesQuestions",
            "id": "23",
            "sections": [
                {
                    "name": "cautionText",
                    "id": "23.1",
                    "fields": [],
                    "style": "",
                    "text": ""
                },
                {
                    "name": "Step1Header",
                    "id": "23.2",
                    "summaryHeader": "Expenses – Questions",
                    "text": "Expenses – Questions",
                    "style": "header-bg",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.3",
                    "style": "mainFrame2",
                    "text": "The expenses listed below are all in the approved category for the benefit program(s) you are apply for and used to help determine benefit amounts. Please answer each question to the best of your knowledge."
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.4",
                    "style": "mainFrame2",
                    "text": "The following questions are for what you pay for housing.  Enter what you pay on a monthly bases for housing. For all housing expenses that do not apply to your household enter $0.00 in the dollar amount space."
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.5",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Do you have Housing Expenses?",
                            "id": "23.5.1",
                            "api_key": "housingExpensesDetailsInfo.housingExpenseInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "housingExpenses",
                    "id": "23.6",
                    "summaryHeader": "Housing Expenses",
                    "fields": [
                        {
                            "name": "housingExpenses",
                            "component": "housingExpensesDetails",
                            "isAccordion": true,
                            "isNotCollapsed": true,
                            "accordionName": "Housing Expenses",
                            "api_key": "housingExpensesDetailsInfo.housingExpensesDetailsInfo",
                            "id": "23.6.1",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "validations": [
                                {
                                    "validation": "currencyCheck",
                                    "message": "Please enter a dollar amount for at least one of the Housing Expenses."
                                }
                            ],
                            "subFields": [
                                {
                                    "name": "headingTitle",
                                    "id": "23.6.1.1",
                                    "subFieldHeader": "Housing Rent:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "houseRentAmt",
                                    "id": "23.6.1.2",
                                    "api_key": "housingExpensesDetailsInfo.houseRentAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "houseRentPayFrequency",
                                    "id": "23.6.1.3",
                                    "api_key": "housingExpensesDetailsInfo.houseRentPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.6.1.2",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.6.1.2",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.6.1.4",
                                    "subFieldHeader": "Lot Rent:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "lotRentAmt",
                                    "id": "23.6.1.5",
                                    "api_key": "housingExpensesDetailsInfo.lotRentAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "lotRentPayFrequency",
                                    "id": "23.6.1.6",
                                    "api_key": "housingExpensesDetailsInfo.lotRentPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.6.1.5",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.6.1.5",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.6.1.7",
                                    "subFieldHeader": "Mortgage:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "mortgageAmt",
                                    "id": "23.6.1.8",
                                    "api_key": "housingExpensesDetailsInfo.mortgageAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "mortgagePayFrequency",
                                    "id": "23.6.1.9",
                                    "api_key": "housingExpensesDetailsInfo.mortgagePayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.6.1.8",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.6.1.8",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.6.1.10",
                                    "subFieldHeader": "Home owner's Insurance:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "homeOwnersInsuranceAmt",
                                    "id": "23.6.1.11",
                                    "api_key": "housingExpensesDetailsInfo.homeOwnersInsuranceAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "homeOwnersInsPayFrequency",
                                    "id": "23.6.1.12",
                                    "api_key": "housingExpensesDetailsInfo.homeOwnersInsPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.6.1.11",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.6.1.11",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.6.1.13",
                                    "subFieldHeader": "Property taxes:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "propertyTaxAmt",
                                    "id": "23.6.1.14",
                                    "api_key": "housingExpensesDetailsInfo.propertyTaxAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "propertyTaxPayFrequency",
                                    "id": "23.6.1.15",
                                    "api_key": "housingExpensesDetailsInfo.propertyTaxPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.6.1.14",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.6.1.14",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.6.1.16",
                                    "subFieldHeader": "Housing Association Fees",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "housingAssocationAmt",
                                    "id": "23.6.1.17",
                                    "api_key": "housingExpensesDetailsInfo.housingAssocationAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "housingAssocationFrequency",
                                    "id": "23.6.1.18",
                                    "api_key": "housingExpensesDetailsInfo.housingAssocationFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.6.1.17",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.6.1.17",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.5.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.7",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.8",
                    "style": "mainFrame2",
                    "text": "The following questions are for what you pay for utilities.  Enter what you pay on a monthly bases for utilities. For all utility expenses that do not apply to your household enter $0.00 in the dollar amount space."
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.9",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Do you have <Tooltip title=\"Utilities expense is the cost incurred by using utilities such as electricity, water, waste disposal, heating, and sewage. \" placement=\"bottom\"><span style=\"color: #0054AD\"><u>Utility Expenses</u></span></Tooltip>?",
                            "summaryCaption": "Do you have Utility Expenses?",
                            "id": "23.9.1",
                            "api_key": "housingExpensesDetailsInfo.utilityExpenseInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "utilityExpenses",
                    "id": "23.10",
                    "summaryHeader": "Utility Expenses",
                    "fields": [
                        {
                            "name": "utilityExpenses",
                            "component": "utilityExpensesDetails",
                            "isAccordion": true,
                            "isNotCollapsed": true,
                            "api_key": "housingExpensesDetailsInfo.housingExpensesDetailsInfo",
                            "accordionName": "Utility Expenses",
                            "id": "23.10.1",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "validations": [
                                {
                                    "validation": "currencyCheck",
                                    "message": "Please enter a dollar amount for at least one of the Utility Expense type"
                                }
                            ],
                            "subFields": [
                                {
                                    "name": "headingTitle",
                                    "id": "23.10.1.1",
                                    "subFieldHeader": "Heating Costs",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "heatingCostAmt",
                                    "id": "23.10.1.2",
                                    "api_key": "housingExpensesDetailsInfo.heatingCostAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "heatingCostPayFrequency",
                                    "id": "23.10.1.3",
                                    "api_key": "housingExpensesDetailsInfo.heatingCostPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.10.1.2",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.10.1.2",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.10.1.4",
                                    "subFieldHeader": "Water Bills:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "waterBillAmt",
                                    "id": "23.10.1.5",
                                    "api_key": "housingExpensesDetailsInfo.waterBillAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "waterBillPayFrequency",
                                    "id": "23.10.1.6",
                                    "api_key": "housingExpensesDetailsInfo.waterBillPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.10.1.5",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.10.1.5",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.10.1.7",
                                    "subFieldHeader": "Electricity Bills:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "electricityBillAmt",
                                    "id": "23.10.1.8",
                                    "api_key": "housingExpensesDetailsInfo.electricityBillAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "electricityBillPayFrequency",
                                    "id": "23.10.1.9",
                                    "api_key": "housingExpensesDetailsInfo.electricityBillPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.10.1.8",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.10.1.8",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                },
                                {
                                    "name": "headingTitle",
                                    "id": "23.10.1.10",
                                    "subFieldHeader": "Telephone Bills:",
                                    "style": {
                                        "class": "subfield-header",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "telephoneBillAmt",
                                    "id": "23.10.1.11",
                                    "api_key": "housingExpensesDetailsInfo.telephoneBillAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "telephoneBillPayFrequency",
                                    "id": "23.10.1.12",
                                    "api_key": "housingExpensesDetailsInfo.telephoneBillPayFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "toggleValidation": "enable",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "23.10.1.11",
                                            "DependencyType": "Validation",
                                            "DependencyValue": 0
                                        },
                                        {
                                            "DependencyID": "23.10.1.11",
                                            "DependencyType": "Editable",
                                            "DependencyValue": 0
                                        }
                                    ],
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ]
                                }

                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.9.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.11",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.12",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Is anyone in your household incurring child or adult care expenses because they are working? ",
                            "id": "23.12.1",
                            "api_key": "expensesQuestionarreInfo.adultOrChildCareExpensesInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "confirmBeforeClear": true,
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "CustomComponent",
                    "id": "23.13",
                    "fields": [
                        {
                            "name": "otherNames34",
                            "component": "checkBoxGroup",
                            "initialValue": [],
                            "id": "23.13.1",
                            "placeholder": "Household Member's Full Name",
                            "caption": "Select all members of your household that are incurring these expenses",
                            "api_key": "expensesQuestionarreInfo.adultOrChildCareMbrs",
                            "style": {
                                "snapClass": "label-design",
                                "class": "",
                                "colWidth": 12
                            },
                            "confirmBeforeClear": true,
                            "required": true,
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select a value."
                                }
                            ]
                        },
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.12.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "CustomComponent",
                    "id": "23.34",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Is this expense incurred for any member who is not included in the household members list",
                            "id": "23.34.1",
                            "api_key": "expensesQuestionarreInfo.houseHMNotInclInListExpensesIncurredInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "confirmBeforeClear": true,
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.12.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.14",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.15",
                    "style": "mainFrame2",
                    "text": "<b>Medical Expenses</b>"
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.16",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Does anyone in your household have Medical Expenses?",
                            "id": "23.16.1",
                            "api_key": "expensesQuestionarreInfo.medicalExpensesInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "confirmBeforeClear": true,
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "CustomComponent",
                    "id": "23.17",
                    "fields": [
                        {
                            "name": "otherNames34",
                            "component": "checkBoxGroup",
                            "initialValue": [],
                            "id": "23.17.1",
                            "placeholder": "Household Member's Full Name",
                            "caption": "Select all household members who have Medical Expenses",
                            "api_key": "expensesQuestionarreInfo.medicalExpensesMbrs",
                            "style": {
                                "snapClass": "label-design",
                                "class": "",
                                "colWidth": 12
                            },
                            "confirmBeforeClear": true,
                            "required": true,
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select a value."
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.16.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.18",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.19",
                    "style": "mainFrame2",
                    "text": "<b>Dental Expenses</b>"
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.20",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Does anyone in your household have Dental Expenses?",
                            "id": "23.20.1",
                            "api_key": "expensesQuestionarreInfo.dentalExpensesInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "confirmBeforeClear": true,
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "CustomComponent",
                    "id": "23.21",
                    "fields": [
                        {
                            "name": "otherNames34",
                            "component": "checkBoxGroup",
                            "initialValue": [],
                            "id": "23.21.1",
                            "placeholder": "Household Member's Full Name",
                            "caption": "Select all household members who have Dental Expenses",
                            "api_key": "expensesQuestionarreInfo.dentalExpensesMbrs",
                            "style": {
                                "snapClass": "label-design",
                                "class": "",
                                "colWidth": 12
                            },
                            "confirmBeforeClear": true,
                            "required": true,
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select a value."
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.20.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.22",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.23",
                    "style": "mainFrame2",
                    "text": "<b>Health Insurance Coverage Expenses</b>"
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.24",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Does anyone in your household pay premiums for medical, dental, vision, or disability insurance?",
                            "id": "23.24.1",
                            "api_key": "expensesQuestionarreInfo.insurancePremiumExpensesInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "confirmBeforeClear": true,
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "CustomComponent",
                    "id": "23.25",
                    "fields": [
                        {
                            "name": "otherNames34",
                            "component": "checkBoxGroup",
                            "initialValue": [],
                            "id": "23.25.1",
                            "placeholder": "Household Member's Full Name",
                            "caption": "Select all household members who pay premiums for medical, dental, vision, or disability insurance",
                            "api_key": "expensesQuestionarreInfo.insuranceExpensesMbrs",
                            "style": {
                                "snapClass": "label-design",
                                "class": "",
                                "colWidth": 12
                            },
                            "confirmBeforeClear": true,
                            "required": true,
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select a value."
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.24.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.26",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.27",
                    "style": "mainFrame2",
                    "text": "<b>Medicare Coverage Expenses</b>"
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.28",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Is anyone in your household paying a Medicare premium?",
                            "id": "23.28.1",
                            "api_key": "expensesQuestionarreInfo.medicareExpensesInd",
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "confirmBeforeClear": true,
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "CustomComponent",
                    "id": "23.29",
                    "fields": [
                        {
                            "name": "otherNames34",
                            "component": "checkBoxGroup",
                            "initialValue": [],
                            "id": "23.29.1",
                            "placeholder": "Household Member's Full Name",
                            "caption": "Select all household members paying a Medicare premium ",
                            "api_key": "expensesQuestionarreInfo.medicareExpensesMbrs",
                            "style": {
                                "snapClass": "label-design",
                                "class": "",
                                "colWidth": 12
                            },
                            "confirmBeforeClear": true,
                            "required": true,
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select a value."
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.28.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "Step1Header",
                    "id": "23.30",
                    "text": "",
                    "style": "horizontalLine",
                    "fields": []
                },
                {
                    "name": "simpleText",
                    "fields": [],
                    "id": "23.31",
                    "style": "mainFrame2",
                    "text": "The Child and/or Spousal Support Payments you claim as deductions on your federal taxes."
                },
                {
                    "name": "someoneElseApplication",
                    "id": "23.32",
                    "fields": [
                        {
                            "name": "type",
                            "component": "radio",
                            "required": true,
                            "caption": "Does anyone in your household make Child or Spousal Support Payments?",
                            "id": "23.32.1",
                            "api_key": "expensesQuestionarreInfo.childOrSpousalPaymentExpensesInd",
                            "confirmBeforeClear": true,
                            "style": {
                                "class": "custom-radio",
                                "colWidth": ""
                            },
                            "options": [
                                {
                                    "value": "Yes",
                                    "title": "Yes"
                                },
                                {
                                    "value": "No",
                                    "title": "No"
                                }
                            ],
                            "initialValue": "",
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select Yes or No."
                                }
                            ]
                        }
                    ]
                },
                {
                    "name": "CustomComponent",
                    "id": "23.33",
                    "fields": [
                        {
                            "name": "otherNames34",
                            "component": "checkBoxGroup",
                            "initialValue": [],
                            "id": "23.33.1",
                            "placeholder": "Household Member's Full Name",
                            "caption": "Select all household members making these payments.",
                            "api_key": "expensesQuestionarreInfo.childOrSpousalExpensesMbrs",
                            "style": {
                                "snapClass": "label-design",
                                "class": "",
                                "colWidth": 12
                            },
                            "confirmBeforeClear": true,
                            "required": true,
                            "validations": [
                                {
                                    "validation": "IsMandatory",
                                    "message": "Please select a value."
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.32.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "Yes"
                        }
                    ],
                    "ShouldNotBeRendered": true
                }
            ],
            "ShouldBeRendered": true
        },
        {
            "name": "expensesInformation",
            "id": "25",
            "sections": [
                {
                    "name": "Step1Header",
                    "id": "25.1",
                    "summaryHeader": "Expenses Details - ",
                    "text": "Expenses Details - ",
                    "DisplayHHMemberName": true,
                    "style": "header-bg",
                    "fields": []
                },
                {
                "name": "adultOrChildCareExpensesSection",
                    "id": "25.2",
                    "summaryHeader": "Adult or Child Care Expenses",
                    "isNotCollapsed": true,
                    "fields": [
                        {
                            "name": "adultOrChildCareExpenses",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Adult or Child Care Expenses",
                            "id": "25.2.1",
                            "api_key": "expensesDetailsInfo.adultOrChildCareExpenses",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "otherIncomePayementType",
                                    "id": "25.2.1.1",
                                    "component": "select",
                                    "placeholder": "Select Adult or Child Care Expenses Type",
                                    "summaryCaption": "Adult or Child Care Expenses Type",
                                    "required": true,
                                    "api_key": "adultOrChildCareExpenses.adultOrChildCareExpenseType",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "initialValue": "",
                                    "options": [
                                        {
                                            "title": "Day Care - Licensed",
                                            "value": "Day Care - Licensed"
                                        },
                                        {
                                            "title": "Day Care - Private Pay",
                                            "value": "Day Care - Private Pay"
                                        },
                                        {
                                            "title": "Care for Disabled Household Member",
                                            "value": "Care for Disabled Household Member"
                                        },
                                        {
                                            "title": "Transportation Cost for Care",
                                            "value": "Transportation Cost for Care"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value"
                                        }
                                    ]
                                },
                                {
                                    "name": "amtPaid",
                                    "id": "25.2.1.2",
                                    "api_key": "adultOrChildCareExpenses.amtPaid",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.2.1.3",
                                    "api_key": "adultOrChildCareExpenses.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                },
                                {
                                    "name": "paymentStartDate",
                                    "id": "25.2.1.4",
                                    "api_key": "adultOrChildCareExpenses.paymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Payment Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Payment Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.2.1.5",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.2.1.6",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }


                            ]
                        },
                        {
                            "name": "adultOrChildCareExpenses",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Adult or Child Care Expenses",
                            "id": "25.2.1",
                            "api_key": "expensesDetailsInfo.adultOrChildCareExpenses",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "otherIncomePayementType",
                                    "id": "25.2.1.1",
                                    "component": "select",
                                    "placeholder": "Select Adult or Child Care Expenses Type",
                                    "summaryCaption": "Adult or Child Care Expenses Type",
                                    "required": true,
                                    "api_key": "adultOrChildCareExpenses.adultOrChildCareExpenseType",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "initialValue": "",
                                    "options": [
                                        {
                                            "title": "Day Care - Licensed",
                                            "value": "Day Care - Licensed"
                                        },
                                        {
                                            "title": "Day Care - Private Pay",
                                            "value": "Day Care - Private Pay"
                                        },
                                        {
                                            "title": "Care for Disabled Household Member",
                                            "value": "Care for Disabled Household Member"
                                        },
                                        {
                                            "title": "Transportation Cost for Care",
                                            "value": "Transportation Cost for Care"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value"
                                        }
                                    ]
                                },
                                {
                                    "name": "amtPaid",
                                    "id": "25.2.1.2",
                                    "api_key": "adultOrChildCareExpenses.amtPaid",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.2.1.3",
                                    "api_key": "adultOrChildCareExpenses.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                },
                                {
                                    "name": "paymentStartDate",
                                    "id": "25.2.1.4",
                                    "api_key": "adultOrChildCareExpenses.paymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Payment Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Payment Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.2.1.5",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.2.1.6",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }


                            ]
                        },{
                            "name": "adultOrChildCareExpenses",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Adult or Child Care Expenses",
                            "id": "25.2.1",
                            "api_key": "expensesDetailsInfo.adultOrChildCareExpenses",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "otherIncomePayementType",
                                    "id": "25.2.1.1",
                                    "component": "select",
                                    "placeholder": "Select Adult or Child Care Expenses Type",
                                    "summaryCaption": "Adult or Child Care Expenses Type",
                                    "required": true,
                                    "api_key": "adultOrChildCareExpenses.adultOrChildCareExpenseType",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "initialValue": "",
                                    "options": [
                                        {
                                            "title": "Day Care - Licensed",
                                            "value": "Day Care - Licensed"
                                        },
                                        {
                                            "title": "Day Care - Private Pay",
                                            "value": "Day Care - Private Pay"
                                        },
                                        {
                                            "title": "Care for Disabled Household Member",
                                            "value": "Care for Disabled Household Member"
                                        },
                                        {
                                            "title": "Transportation Cost for Care",
                                            "value": "Transportation Cost for Care"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value"
                                        }
                                    ]
                                },
                                {
                                    "name": "amtPaid",
                                    "id": "25.2.1.2",
                                    "api_key": "adultOrChildCareExpenses.amtPaid",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.2.1.3",
                                    "api_key": "adultOrChildCareExpenses.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a Payment Frequency"
                                        }
                                    ],
                                },
                                {
                                    "name": "paymentStartDate",
                                    "id": "25.2.1.4",
                                    "api_key": "adultOrChildCareExpenses.paymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Payment Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Payment Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.2.1.5",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.2.1.6",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }


                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.13.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "",
                            "DependsOn": "HouseholdMember"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "medicalExpensesDetailsSection",
                    "id": "25.3",
                    "summaryHeader": "Medical Expense details",
                    "isNotCollapsed": false,
                    "fields": [
                        {
                            "name": "medicalExpensesDetails",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Medical Expense details",
                            "id": "25.3.1",
                            "api_key": "expensesDetailsInfo.medicalExpensesDetails",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "medicalExpenseType",
                                    "id": "25.3.1.1",
                                    "api_key": "medicalExpensesDetails.medicalExpenseType",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "summaryCaption": "Medical Expense Type",
                                    "placeholder": "Select Medical Expense Type",
                                    "options": [
                                        {
                                            "title": "Ambulance Transportation",
                                            "value": "Ambulance Transportation"
                                        },
                                        {
                                            "title": "Cost of Care in a Nursing Home",
                                            "value": "Cost of Care in a Nursing Home"
                                        },
                                        {
                                            "title": "DME",
                                            "value": "DME"
                                        },
                                        {
                                            "title": "Drug Supplies",
                                            "value": "Drug Supplies"
                                        },
                                        {
                                            "title": "Eyeglasses",
                                            "value": "Eyeglasses"
                                        },
                                        {
                                            "title": "Hearing Aids",
                                            "value": "Hearing Aids"
                                        },
                                        {
                                            "title": "Hospitalization",
                                            "value": "Hospitalization"
                                        },
                                        {
                                            "title": "Lodging for medical treatment",
                                            "value": "Lodging for medical treatment"
                                        },
                                        {
                                            "title": "Medical Supplies",
                                            "value": "Medical Supplies"
                                        },
                                        {
                                            "title": "Other",
                                            "value": "Other"
                                        },
                                        {
                                            "title": "Outpatient Treatment",
                                            "value": "Outpatient Treatment"
                                        },
                                        {
                                            "title": "Personal Care Attendant",
                                            "value": "Personal Care Attendant"
                                        },
                                        {
                                            "title": "Personal Care in the Home",
                                            "value": "Personal Care in the Home"
                                        },
                                        {
                                            "title": "Prescription Drugs",
                                            "value": "Prescription Drugs"
                                        },
                                        {
                                            "title": "Prosthetics",
                                            "value": "Prosthetics"
                                        },
                                        {
                                            "title": "Psychotherapy",
                                            "value": "Psychotherapy"
                                        },
                                        {
                                            "title": "Securing & maintaining service animals",
                                            "value": "Securing & maintaining service animals"
                                        },
                                        {
                                            "title": "Transportation for medical treatment",
                                            "value": "Transportation for medical treatment"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "medicalExpenseDesc",
                                    "id": "25.3.1.2",
                                    "api_key": "medicalExpensesDetails.medicalExpenseDesc",
                                    "component": "input",
                                    "required": true,
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Enter Other Medical Expense Description",
                                    "maxLength": "50",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter the other medical expense description"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "25.3.1.1",
                                            "DependencyType": "Visibility",
                                            "DependencyValue": "Other"
                                        }
                                    ],
                                    "ShouldNotBeRendered": true
                                },
                                {
                                    "name": "amtPaid",
                                    "id": "25.3.1.3",
                                    "api_key": "medicalExpensesDetails.amtPaid",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.3.1.4",
                                    "api_key": "medicalExpensesDetails.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "paymentStartDate",
                                    "id": "25.3.1.5",
                                    "api_key": "medicalExpensesDetails.paymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Payment Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Payment Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.3.1.6",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.3.1.7",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.17.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "",
                            "DependsOn": "HouseholdMember"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "dentalExpensedetailsSection",
                    "id": "25.4",
                    "summaryHeader": "Dental Expense details",
                    "isNotCollapsed": false,
                    "fields": [
                        {
                            "name": "dentalExpenseDetails",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Dental Expense details",
                            "id": "25.4.1",
                            "api_key": "expensesDetailsInfo.dentalExpensesDetails",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "dentalExpenseType",
                                    "id": "25.4.1.1",
                                    "api_key": "dentalExpensesDetails.dentalExpenseType",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "summaryCaption": "Dental Expense Type",
                                    "placeholder": "Select Dental  Expense Type",
                                    "options": [
                                        {
                                            "title": "Dentures",
                                            "value": "Dentures"
                                        },
                                        {
                                            "title": "Root Canal",
                                            "value": "Root Canal"
                                        },
                                        {
                                            "title": "Transportation",
                                            "value": "Transportation"
                                        },
                                        {
                                            "title": "Extraction",
                                            "value": "Extraction"
                                        },
                                        {
                                            "title": "Other",
                                            "value": "Other"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "dentalExpenseDesc",
                                    "id": "25.4.1.2",
                                    "api_key": "dentalExpensesDetails.dentalExpenseDesc",
                                    "component": "input",
                                    "required": true,
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Enter Other Dental Expense Description",
                                    "maxLength": "50",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter the other dental expense description"
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "25.4.1.1",
                                            "DependencyType": "Visibility",
                                            "DependencyValue": "Other"
                                        }
                                    ],
                                    "ShouldNotBeRendered": true
                                },
                                {
                                    "name": "amtPaid",
                                    "id": "25.4.1.3",
                                    "api_key": "dentalExpensesDetails.amtPaid",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Amount Paid",
                                    "summaryCaption": "Amount",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.4.1.4",
                                    "api_key": "dentalExpensesDetails.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "paymentStartDate",
                                    "id": "25.4.1.5",
                                    "api_key": "dentalExpensesDetails.paymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Payment Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Payment Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.4.1.6",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.4.1.7",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.21.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "",
                            "DependsOn": "HouseholdMember"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "insurancePremiumDetailsInfoListSection",
                    "id": "25.5",
                    "summaryHeader": "Insurance Premium  Details",
                    "isNotCollapsed": false,
                    "fields": [
                        {
                            "name": "insurancePremiumDetailsInfoList",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Insurance Premium  Details",
                            "id": "25.5.1",
                            "api_key": "expensesDetailsInfo.insurancePremiumDetailsInfoList",
                            "style": {
                                "class": "className",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "policyHolderName",
                                    "id": "25.5.1.1",
                                    "api_key": "insurancePremiumDetailsInfoList.policyHolderName",
                                    "component": "input",
                                    "required": false,
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Name of Policy Holder",
                                    "maxLength": "50"
                                },
                                {
                                    "name": "insurancePremiumType",
                                    "id": "25.5.1.2",
                                    "api_key": "insurancePremiumDetailsInfoList.insurancePremiumType",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Insurance Type",
                                    "options": [
                                        {
                                            "title": "Dental Insurance",
                                            "value": "Dental Insurance"
                                        },
                                        {
                                            "title": "Disability Insurance",
                                            "value": "Disability Insurance"
                                        },
                                        {
                                            "title": "Medical Insurance",
                                            "value": "Medical Insurance"
                                        },
                                        {
                                            "title": "Vision Insurance",
                                            "value": "Vision Insurance"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "premiumAmt",
                                    "id": "25.5.1.3",
                                    "api_key": "insurancePremiumDetailsInfoList.premiumAmt",
                                    "component": "input",
                                    "required": true,
                                    "caption": "Premium Amount",
                                    "summaryCaption": "Amount",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "placeholder": "Enter Amount",
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.5.1.4",
                                    "api_key": "insurancePremiumDetailsInfoList.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "premiumStartDate",
                                    "id": "25.5.1.5",
                                    "api_key": "insurancePremiumDetailsInfoList.premiumStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Start Date",
                                    "validations": [
                                        {
                                            "validation": "CheckDateRange",
                                            "message": "The \"Premium End Date\" must be after the \"Premium Start Date\"."
                                        },
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Start Date is required. "
                                        }
                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "25.5.1.6",
                                            "DependencyType": "Compare",
                                            "DependencyValue": "isGreater"
                                        }
                                    ]
                                },
                                {
                                    "name": "premiumEndDate",
                                    "id": "25.5.1.6",
                                    "api_key": "insurancePremiumDetailsInfoList.premiumEndDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "End Date",
                                    "validations": [

                                        {
                                            "validation": "CheckDateRange",
                                            "message": "The \"Premium End Date\" must be after the \"Premium Start Date\"."
                                        },
                                        {
                                            "validation": "IsMandatory",
                                            "message": "End Date is required."
                                        }

                                    ],
                                    "Dependency": [
                                        {
                                            "DependencyID": "25.5.1.5",
                                            "DependencyType": "Compare",
                                            "DependencyValue": "isLesser"
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.5.1.7",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.5.1.8",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.25.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "",
                            "DependsOn": "HouseholdMember"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "medicareExpenseDetailsSection",
                    "id": "25.6",
                    "summaryHeader": "Medicare Expense Details",
                    "isNotCollapsed": false,
                    "fields": [
                        {
                            "name": "medicareExpenseDetails",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Medicare Expense Details",
                            "id": "25.6.1",
                            "api_key": "expensesDetailsInfo.medicareDetailsInfoList",
                            "style": {
                                "class": "",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "typeOfMedicareCoverage",
                                    "id": "25.6.1.1",
                                    "component": "select",
                                    "placeholder": "Type Of Medicare Coverage",
                                    "required": true,
                                    "api_key": "medicareDetailsInfoList.medicareCoverageType",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "initialValue": "",
                                    "options": [
                                        {
                                            "title": "Medicare Part A",
                                            "value": "Medicare Part A"
                                        },
                                        {
                                            "title": "Medicare Part A & B",
                                            "value": "Medicare Part A & B"
                                        },
                                        {
                                            "title": "Medicare Part B",
                                            "value": "Medicare Part B"
                                        },
                                        {
                                            "title": "Medicare Part C",
                                            "value": "Medicare Part C"
                                        },
                                        {
                                            "title": "Medicare Part D",
                                            "value": "Medicare Part D"
                                        },
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ]
                                },
                                {
                                    "name": "monthlyPaymentAmount",
                                    "id": "25.6.1.2",
                                    "component": "input",
                                    "caption": "Monthly Payment Amount",
                                    "summaryCaption": "Amount",
                                    "placeholder": "Enter Amount",
                                    "required": true,
                                    "api_key": "medicareDetailsInfoList.medicareMonthlyAmt",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "medicarePremiumStartDate",
                                    "id": "25.6.1.3",
                                    "api_key": "medicareDetailsInfoList.medicarePaymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Medicare Premium Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.6.1.4",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.6.1.5",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.29.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "",
                            "DependsOn": "HouseholdMember"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
                {
                    "name": "childOrSpousalSupportpaymentExpense",
                    "id": "25.7",
                    "summaryHeader": "Child or Spousal Support payment Expense Details",
                    "isNotCollapsed": false,
                    "fields": [
                        {
                            "name": "ChildOrSpousalSupportpaymentExpenseDetails",
                            "isCustom": true,
                            "isAccordion": true,
                            "restrictAddMore": "6",
                            "accordionName": "Child or Spousal Support payment Expense Details",
                            "id": "25.7.1",
                            "api_key": "expensesDetailsInfo.childOrSpousalSupportPaymentDetails",
                            "style": {
                                "class": "",
                                "colWidth": "12"
                            },
                            "subFields": [
                                {
                                    "name": "typeOfMedicareCoverage",
                                    "id": "25.7.1.1",
                                    "component": "select",
                                    "placeholder": "Child or Spousal Payment Type",
                                    "required": true,
                                    "api_key": "childOrSpousalSupportPaymentDetails.childSpousalPaymentType",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "initialValue": "",
                                    "options": [
                                        {
                                            "title": "Child Support",
                                            "value": "Child Support"
                                        },
                                        {
                                            "title": "Spousal Support/Alimony",
                                            "value": "Spousal Support/Alimony"
                                        },

                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ]
                                },
                                {
                                    "name": "type",
                                    "component": "radio",
                                    "required": true,
                                    "caption": "Is the Payment Court-Ordered?",
                                    "id": "25.7.1.2",
                                    "api_key": "childOrSpousalSupportPaymentDetails.courtOrdered",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "12"
                                    },
                                    "options": [
                                        {
                                            "value": "Yes",
                                            "title": "Yes"
                                        },
                                        {
                                            "value": "No",
                                            "title": "No"
                                        }
                                    ],
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select Yes or No."
                                        }
                                    ]
                                },
                                {
                                    "name": "paymentAmount",
                                    "id": "25.7.1.3",
                                    "component": "input",
                                    "caption": "Payment Amount",
                                    "summaryCaption": "Amount",
                                    "placeholder": "Enter Amount",
                                    "required": true,
                                    "api_key": "childOrSpousalSupportPaymentDetails.amtPaid",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "currency",
                                    "dollarSymbolRequired": true,
                                    "initialValue": "",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please enter a dollar amount."
                                        },
                                        {
                                            "validation": "CurrencyChar",
                                            "currencylength": "9"
                                        }
                                    ]
                                },
                                {
                                    "name": "payFrequency",
                                    "id": "25.7.1.4",
                                    "api_key": "childOrSpousalSupportPaymentDetails.payFrequency",
                                    "component": "select",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn-oneLine",
                                        "colWidth": "6"
                                    },
                                    "placeholder": "Frequency",
                                    "options": [
                                        {
                                            "title": "Annually",
                                            "value": "Annually"
                                        },
                                        {
                                            "title": "Every Two Weeks",
                                            "value": "Every Two Weeks"
                                        },
                                        {
                                            "title": "Monthly",
                                            "value": "Monthly"
                                        },
                                        {
                                            "title": "Quarterly",
                                            "value": "Quarterly"
                                        },
                                        {
                                            "title": "Twice a Month",
                                            "value": "Twice a Month"
                                        },
                                        {
                                            "title": "Weekly",
                                            "value": "Weekly"
                                        }
                                    ],
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Please select a value."
                                        }
                                    ],
                                },
                                {
                                    "name": "paymentStartDate",
                                    "id": "25.7.1.5",
                                    "api_key": "childOrSpousalSupportPaymentDetails.paymentStartDate",
                                    "component": "input",
                                    "required": true,
                                    "initialValue": "",
                                    "style": {
                                        "class": "dynamic-cust-mrgn",
                                        "colWidth": "6"
                                    },
                                    "type": "date",
                                    "placeholder": "Payment Start Date",
                                    "validations": [
                                        {
                                            "validation": "IsMandatory",
                                            "message": "Payment Start Date is required. "
                                        }
                                    ]
                                },
                                {
                                    "name": "addMember",
                                    "id": "25.7.1.6",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "ADD MORE",
                                    "style": {
                                        "class": "accordion-add-button",
                                        "colWidth": "12"
                                    }
                                },
                                {
                                    "name": "removeMember",
                                    "id": "25.7.1.7",
                                    "component": "input",
                                    "type": "button",
                                    "caption": "DELETE",
                                    "style": {
                                        "class": "accordion-remove-visible-button",
                                        "colWidth": "12"
                                    }
                                }
                            ]
                        }
                    ],
                    "Dependency": [
                        {
                            "DependencyID": "23.33.1",
                            "DependencyType": "Visibility",
                            "DependencyValue": "",
                            "DependsOn": "HouseholdMember"
                        }
                    ],
                    "ShouldNotBeRendered": true
                },
            ],
            "Dependency": [
                {
                    "DependencyID": "4.6.1",
                    "DependencyType": "Count",
                    "DependencyValue": ""
                }
            ],
            "ShouldBeRendered": true,
            "linkRequired": true,
        }
    ]
}

export default enExpensesAndDeductionsData;