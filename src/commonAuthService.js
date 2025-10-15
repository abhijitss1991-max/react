import Storage from './utils/storage';
import moment from 'moment';

export const validateAuthSession = () =>{
    let authSavedTime = Storage.getItem("authTimer")
    if(authSavedTime){
        let dateFuture = new Date();
        let dateNow = authSavedTime;
        const formatDate = moment(dateNow);
        return moment(dateFuture).diff(formatDate, 'minutes');
    }else{
        return 0
    }   

}


 