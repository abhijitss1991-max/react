import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import Pagination from '@material-ui/lab/Pagination';
//import Pagination from '../../components/oitCollapsing/Pagination';

const useStyles = makeStyles((theme) => ({
  root: {
    '& > *': {
      marginTop: theme.spacing(2),
      display:"flex",
    justifyContent: "center"


    },
  },
}));

export default function PaginationMap(props) {
  const classes = useStyles();
  /* istanbul ignore next */
  const handelChange = (event, page) => {
    props.callPagination(page);
  }

  

  return (
    <div className={classes.root}>
      <Pagination onChange={handelChange} count={props.pageCount} size="small" page={props.currentPageNo}  classes="paginationDiv"/>
      
      {/* <Pagination
					currentPage=1
					totalPages=10
					nextPage=2
					previousPage=0
				/> */}
      
    </div>
  );
}