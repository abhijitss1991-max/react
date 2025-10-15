/* Copyright (C) Conduent Inc. - All Rights Reserved
 * Unauthorized copying of this file, via any medium is strictly prohibited
 * Proprietary and confidential
 * Written by Inadev Corporation, September 2019.
 */
const raf = global.requestAnimationFrame = callback => {
	setTimeout(callback, 0);
};

export default raf;
