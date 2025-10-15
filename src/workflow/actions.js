import * as t from './types';
export const setWorkflowMap =(workflowMap) => {
  return ({
    type: t.UPDATE_WORKFLOW,
    payload: workflowMap
  })
}
export const updateWorkflowMap = (routeId, fieldData) => {
  return (dispatch, getState) => {
    const state = getState();
    let workflowMap = {...state.workflow.map};
    workflowMap[routeId] = {
      ...workflowMap[routeId],
      fields: fieldData
    };
    dispatch({
      type: t.UPDATE_WORKFLOW,
      payload: workflowMap
    })
  };
}