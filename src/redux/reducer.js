import { handleActions } from 'redux-actions';

import * as C from './constants';

export const initialState = {
  exampleData: [],
  lastFetched: null,
  auth: {},
  broadcasts: [],
  myDocuments: null,
  documentTypes: null,
  organizations: null,
  projects: null,
  document: null,
  documentAttachments: null,
  documentContacts: null,
  states: null,
  editDocumentContact: null,
  regions: null,
  editDocumentRegions: null,
  counties: null,
  editDocumentCounties: null,
  cities: null,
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

const getDocumentTypesSuccess = (state, action) => ({
  ...state,
  documentTypes: action.payload,
});

const getOrganizationsSuccess = (state, action) => ({
  ...state,
  organizations: action.payload,
});

const getProjectsSuccess = (state, action) => ({
  ...state,
  projects: action.payload,
});

const getDocumentSuccess = (state, action) => ({
  ...state,
  document: action.payload,
});

const getDocumentAttachmentsSuccess = (state, action) => ({
  ...state,
  documentAttachments: action.payload,
});

const getDocumentContactsSuccess = (state, action) => ({
  ...state,
  documentContacts: action.payload,
});

const getEditDocumentContactSuccess = (state, action) => ({
  ...state,
  editDocumentContact: action.payload,
});

const getStatesSuccess = (state, action) => ({
  ...state,
  states: action.payload,
});

const getRegionsSuccess = (state, action) => ({
  ...state,
  regions: action.payload,
});

const getEditDocumentRegionsSuccess = (state, action) => ({
  ...state,
  editDocumentRegions: action.payload,
});

const getCountiesSuccess = (state, action) => ({
  ...state,
  counties: action.payload,
});

const getEditDocumentCountiesSuccess = (state, action) => ({
  ...state,
  editDocumentCounties: action.payload,
});

const getCitiesSuccess = (state, action) => ({
  ...state,
  cities: action.payload,
});

export default handleActions({
  [C.GET_EXAMPLE_DATA_SUCCESS]: getExampleDataSuccess,
  [C.GET_AUTH_SUCCESS]: getAuthSuccess,
  [C.GET_BROADCASTS_SUCCESS]: getBroadcastsSuccess,
  [C.GET_MY_DOCUMENTS_SUCCESS]: getMyDocumentsSuccess,
  [C.GET_DOCUMENT_TYPES_SUCCESS]: getDocumentTypesSuccess,
  [C.GET_ORGANIZATIONS_SUCCESS]: getOrganizationsSuccess,
  [C.GET_PROJECTS_SUCCESS]: getProjectsSuccess,
  [C.GET_DOCUMENT_SUCCESS]: getDocumentSuccess,
  [C.GET_DOCUMENT_ATTACHMENTS_SUCCESS]: getDocumentAttachmentsSuccess,
  [C.GET_DOCUMENT_CONTACTS_SUCCESS]: getDocumentContactsSuccess,
  [C.GET_EDIT_DOCUMENT_CONTACT_SUCCESS]: getEditDocumentContactSuccess,
  [C.GET_STATES_SUCCESS]: getStatesSuccess,
  [C.GET_REGIONS_SUCCESS]: getRegionsSuccess,
  [C.GET_EDIT_DOCUMENT_REGIONS_SUCCESS]: getEditDocumentRegionsSuccess,
  [C.GET_COUNTIES_SUCCESS]: getCountiesSuccess,
  [C.GET_EDIT_DOCUMENT_COUNTIES_SUCCESS]: getEditDocumentCountiesSuccess,
  [C.GET_CITIES_SUCCESS]: getCitiesSuccess,
}, initialState);
