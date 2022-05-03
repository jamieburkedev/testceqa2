import { createAction } from 'redux-actions';

import * as C from './constants';

export const getExampleData = createAction(C.GET_EXAMPLE_DATA);
export const getExampleDataSuccess = createAction(C.GET_EXAMPLE_DATA_SUCCESS);

export const getAuth = createAction(C.GET_AUTH);
export const getAuthSuccess = createAction(C.GET_AUTH_SUCCESS);

export const getBroadcasts = createAction(C.GET_BROADCASTS);
export const getBroadcastsSuccess = createAction(C.GET_BROADCASTS_SUCCESS);

export const getMyDocuments = createAction(C.GET_MY_DOCUMENTS);
export const getMyDocumentsSuccess = createAction(C.GET_MY_DOCUMENTS_SUCCESS);

export const loginUser = createAction(C.LOGIN_USER);
export const logoutUser = createAction(C.LOGOUT_USER);

export const getUserProfile = createAction(C.GET_USER_PROFILE);
export const getUserProfileSuccess = createAction(C.GET_USER_PROFILE_SUCCESS);

export const initApp = createAction(C.INIT_APP);

export const setAccessToken = createAction(C.SET_ACCESS_TOKEN);

export const getUserProfilePicture = createAction(C.GET_USER_PROFILE_PICTURE);
export const getUserProfilePictureSuccess = createAction(C.GET_USER_PROFILE_PICTURE_SUCCESS);

export const getDocumentTypes = createAction(C.GET_DOCUMENT_TYPES);
export const getDocumentTypesSuccess = createAction(C.GET_DOCUMENT_TYPES_SUCCESS);

export const getOrganizations = createAction(C.GET_ORGANIZATIONS);
export const getOrganizationsSuccess = createAction(C.GET_ORGANIZATIONS_SUCCESS);

export const getProjects = createAction(C.GET_PROJECTS);
export const getProjectsSuccess = createAction(C.GET_PROJECTS_SUCCESS);

export const getDocument = createAction(C.GET_DOCUMENT);
export const getDocumentSuccess = createAction(C.GET_DOCUMENT_SUCCESS);

export const getDocumentAttachments = createAction(C.GET_DOCUMENT_ATTACHMENTS);
export const getDocumentAttachmentsSuccess = createAction(C.GET_DOCUMENT_ATTACHMENTS_SUCCESS);

export const getDocumentContacts = createAction(C.GET_DOCUMENT_CONTACTS);
export const getDocumentContactsSuccess = createAction(C.GET_DOCUMENT_CONTACTS_SUCCESS);

export const getEditDocumentContact = createAction(C.GET_EDIT_DOCUMENT_CONTACT);
export const getEditDocumentContactSuccess = createAction(C.GET_EDIT_DOCUMENT_CONTACT_SUCCESS);

export const getStates = createAction(C.GET_STATES);
export const getStatesSuccess = createAction(C.GET_STATES_SUCCESS);

export const getRegions = createAction(C.GET_REGIONS);
export const getRegionsSuccess = createAction(C.GET_REGIONS_SUCCESS);

export const getEditDocumentRegions = createAction(C.GET_EDIT_DOCUMENT_REGIONS);
export const getEditDocumentRegionsSuccess = createAction(C.GET_EDIT_DOCUMENT_REGIONS_SUCCESS);

export const getCounties = createAction(C.GET_COUNTIES);
export const getCountiesSuccess = createAction(C.GET_COUNTIES_SUCCESS);

export const getEditDocumentCounties = createAction(C.GET_EDIT_DOCUMENT_COUNTIES);
export const getEditDocumentCountiesSuccess = createAction(C.GET_EDIT_DOCUMENT_COUNTIES_SUCCESS);

export const getCities = createAction(C.GET_CITIES);
export const getCitiesSuccess = createAction(C.GET_CITIES_SUCCESS);
