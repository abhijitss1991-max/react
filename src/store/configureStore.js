/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * This is the central redux store
 * used by the application.
 */

import { applyMiddleware, compose, createStore } from 'redux';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import thunkMiddleware from 'redux-thunk';
import { composeWithDevTools } from 'redux-devtools-extension';
import reduxImmutableStateInvariant from 'redux-immutable-state-invariant';

import monitorReducersEnhancer from '../enhancers/monitorReducer';
import loggerMiddleware from '../middleware/logger';
import rootReducer from '../reducers/rootReducer';
import {
	eligibilityQuestionsDataMiddleware
} from '../middleware/formDefaultValMiddleware';
import { loaderMiddleware } from '../middleware/loaderMiddleware';
import { meMyHouseholdMiddleware } from '../middleware/meMyHouseholdMiddleware';



// Configures the store and exports the store.
export default function configureStore(preloadedState) {

	// Middleware: Redux Persist Config
	const persistConfig = {
		// Root
		key: 'root',
		// Storage Method (React Native)
		storage: storage,
		// Whitelist (Save Specific Reducers)
		whitelist: [
			'documentUploadReducer',
			'personListReducer',
			'premiumPaymentReducer'
		],
		// Blacklist (Don't Save Specific Reducers)
		blacklist: [
			'homeReducer',
			'helpReducer',
			'eligibilityQuestionsReducer',
			'eligibilityResultPageReducer',
			'eligibilityResultReducer',
			'eligibilityProgressStatusReducer',
			'loaderReducer',
			'loginReducer',
			'signUpReducer',
			'linkMyBenefitsReducer',
			'linkBenefitsSuccessReducer',
			'welcomeIntroductionReducer',
			'appSummaryReducer',
			'userDashboardReducer',
			'reportChangesReducer',
			'submitApplicationReducer',
			'forgotPasswordReducer',
			'forgotUserIdReducer',
			'meMyHouseholdReducer',
			'addressSuggestionsReducer',
			'whatNextReducer',
			'voterRegistrationReducer'
		]
	};

	// Middleware: Redux Persist Persisted Reducer
	const persistedReducer = persistReducer(persistConfig, rootReducer);



	const middlewares = [
		loggerMiddleware,
		thunkMiddleware,
		eligibilityQuestionsDataMiddleware,
		meMyHouseholdMiddleware,
		loaderMiddleware
	];
	if (process.env.NODE_ENV !== 'production') {
		middlewares.unshift(reduxImmutableStateInvariant());
	}

	// Configures the middlewares used by redux
	const middlewareEnhancer = applyMiddleware(...middlewares);

	const enhancers = [middlewareEnhancer, monitorReducersEnhancer];

	let composedEnhancers = compose(...enhancers);
	if (process.env.NODE_ENV === 'development') {
		composedEnhancers = composeWithDevTools(...enhancers);
	}


	// Create the store
	const store = createStore(persistedReducer, preloadedState, composedEnhancers);

	// Middleware: Redux Persist Persister
	const persistor = persistStore(store);

	return { store, persistor };
}
