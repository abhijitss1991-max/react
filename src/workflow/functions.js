export const updatePage = (state, action)  => {
  return {
    ...state,
    currentPage: action.payload
  }
};

export const updateWorkflowMap = (state, action) => {
  return {
    ...state,
    map: action.payload
  }
};