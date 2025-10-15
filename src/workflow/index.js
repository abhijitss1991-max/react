import * as f from './functions';
import * as t from './types';
import INITIAL_STATE from './initialState';
export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case t.UPDATE_PAGE:
      return f.updatePage(state, action);
    case t.UPDATE_WORKFLOW:
      return f.updateWorkflowMap(state, action);
    default:
      return state;
  }
}