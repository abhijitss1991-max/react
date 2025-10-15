export const formatDate = (val,format) =>{
    if(format==='year'){
      return new Date(val).toLocaleString('default',{year: 'numeric'});
    }else{
      return new Date(val).toLocaleString('default',{month: '2-digit',day: '2-digit',year: 'numeric'})
    } 
  }
  
  export const calculateAge = (date) => {
    let today = new Date();
    let birthDate = new Date(date);
    let age = today.getFullYear() - birthDate.getFullYear();
    let m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
  }