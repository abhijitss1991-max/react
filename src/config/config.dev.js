/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
/**
 * This the configuration for development.
 */

export default {
	api: {
		//baseUrl: 'http://localhost:5000/',
		// baseUrl: 'http://10.0.127.245/',
		//baseUrl: 'https://cpuat.portal.conduent.com/',
		//baseUrl: 'https://cpqa.portal.conduent.com/',
	    baseUrl: 'https://cpdev.portal.conduent.com/',
	    //baseUrl: process.env.REACT_APP_BASE_URL,
	    //baseUrl: DEV_URL,

		attemptAllowed: 5,
		// In milliseconds.
		attemptInterval: 3000,
		autoSaveAttemptInterval: 300000
	},
	defaultLang: 'en',
	defaultState: 'GA',
	fakeToken: 'd37fd25d-5388-4c55-898e-bad9b8844883',
	calendarMinDate: '1900-01-01T00:00:01',
	calendarMaxDate: '2070-01-01T00:00:01',
	pregnantMaxDueDate: '2020-12-31T00:00:01',
	uploadDocument: {
		fileSize: 5120, // 5mb file size
		fileAllowed: ['afp', 'bmp', 'doc', 'docx', 'gif', 'jpg', 'jpeg', 'pdf', 'png', 'tif', 'tiff', 'txt', 'xls', 'xlsx']
	},
	idleTimeout: 1000 * 900 * 1,
	idleDebounce: 1000 * 60 * 1,
	refreshAuhTokenTimer: 1000 * 900 * 1,//refresh token timer
	authTimer:15,
	idleTimeoutElement: 'document',
	disableMelissa: true,
	enableCSRF:false,
	mapApiKey: "AIzaSyC0XlUoM4ehPWi2_BiJFN-rSYa7r_ZT6-M",
	//mapApiKey: "mapApi_Key",
	buildVersion: "0.0.12.29" // for DEV release

};
