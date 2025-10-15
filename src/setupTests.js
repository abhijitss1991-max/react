/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */

/**
 * Configuration for enzymne testing library
 */

import Enzyme, { configure, shallow, mount, render } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import '@babel/polyfill';

// Enzyme adaptar setup
configure({ adapter: new Adapter() });
export { shallow, mount, render };
export default Enzyme;
