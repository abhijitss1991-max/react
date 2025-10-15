import React from 'react';
import PropTypes from 'prop-types';

import './video.less';

const Video = props => {
/* istanbul ignore next */
	return (
		<div className="video-container col-md-12 px-0">
			<video
				width="100%"
				controls
				loop={false}
				muted={props.muted}
				autoPlay={props.autoPlay}
				src={props.url}
				className="ms-video" />
		</div>
	);
};

Video.propTypes = {
	url: PropTypes.string.isRequired,
	autoPlay: PropTypes.bool.isRequired,
	muted: PropTypes.bool.isRequired
};
export default Video;
