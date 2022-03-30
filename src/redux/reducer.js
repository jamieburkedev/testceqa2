import { handleActions } from 'redux-actions';

import * as C from './constants';

export const initialState = {
  exampleData: [],
  lastFetched: null,
  auth: {},
  broadcasts: [],
  myDocuments: null,
};

const getExampleDataSuccess = (state, action) => ({
  ...state,
  exampleData: action.payload,
  lastFetched: Date.now(),
});

const getAuthSuccess = (state, action) => ({
  ...state,
  auth: action.payload,
});

const getBroadcastsSuccess = (state, action) => ({
  ...state,
  broadcasts: action.payload,
});

const getMyDocumentsSuccess = (state, action) => ({
  ...state,
  myDocuments: action.payload,
});

export default handleActions({
  [C.GET_EXAMPLE_DATA_SUCCESS]: getExampleDataSuccess,
  [C.GET_AUTH_SUCCESS]: getAuthSuccess,
  [C.GET_BROADCASTS_SUCCESS]: getBroadcastsSuccess,
  [C.GET_MY_DOCUMENTS_SUCCESS]: getMyDocumentsSuccess,
}, initialState);
