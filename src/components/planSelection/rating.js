import React from 'react';
import Rating from '@material-ui/lab/Rating';
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  root: {
    display: 'flex',
    flexDirection: 'column',
    '& > * + *': {
      marginTop: theme.spacing(),
    },
  },
}));

const RatingComponent = (props) => {
  const classes = useStyles();
  const rateValue = props.Rate;
  return (
    <div className={classes.root}>
      <Rating name="customized-10" defaultValue={rateValue}  precision={0.5}  readOnly />
    </div>
  );
}

export default RatingComponent;