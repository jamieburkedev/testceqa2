import { createSelector } from 'reselect';

export const selectDomain = (state) => state.reducer;
export const selectExampleData = (state) => selectDomain(state).exampleData;
export const selectLastFetched = (state) => selectDomain(state).lastFetched;
export const selectAuth = (state) => selectDomain(state).auth;
export const selectGetAuth = (state) => selectDomain(state).getAuth;
export const selectBroadcasts = (state) => selectDomain(state).broadcasts;
export const selectMyDocuments = (state) => selectDomain(state).myDocuments;
export const selectDocumentTypes = (state) => selectDomain(state).documentTypes;
export const selectOrganizations = (state) => selectDomain(state).organizations;
export const selectProjects = (state) => selectDomain(state).projects;
export const selectDocument = (state) => selectDomain(state).document;
export const selectDocumentAttachments = (state) => selectDomain(state).documentAttachments;
export const selectDocumentContacts = (state) => selectDomain(state).documentContacts;
export const selectEditDocumentContact = (state) => selectDomain(state).editDocumentContact;
export const selectStates = (state) => selectDomain(state).states;
export const selectRegions = (state) => selectDomain(state).regions;
export const selectEditDocumentRegions = (state) => selectDomain(state).editDocumentRegions;
export const selectCounties = (state) => selectDomain(state).counties;
export const selectEditDocumentCounties = (state) => selectDomain(state).editDocumentCounties;
export const selectCities = (state) => selectDomain(state).cities;

export const getExampleData = () => createSelector(
  selectExampleData,
  (exampleData) => exampleData,
);

export const getLastFetched = () => createSelector(
  selectLastFetched,
  (lastFetched) => lastFetched,
);

export const getAuth = () => createSelector(
  selectAuth,
  (auth) => auth,
);

export const getBroadcasts = () => createSelector(
  selectBroadcasts,
  (broadcasts) => broadcasts,
);

export const getMyDocuments = () => createSelector(
  selectMyDocuments,
  (myDocuments) => myDocuments,
);

export const getDocumentTypes = () => createSelector(
  selectDocumentTypes,
  (documentTypes) => documentTypes,
);

export const getOrganizations = () => createSelector(
  selectOrganizations,
  (organizations) => organizations,
);

export const getProjects = () => createSelector(
  selectProjects,
  (projects) => projects,
);

export const getDocument = () => createSelector(
  selectDocument,
  (document) => document,
);

export const getDocumentAttachments = () => createSelector(
  selectDocumentAttachments,
  (documentAttachments) => documentAttachments,
);

export const getDocumentContacts = () => createSelector(
  selectDocumentContacts,
  (documentContacts) => documentContacts,
);

export const getEditDocumentContact = () => createSelector(
  selectEditDocumentContact,
  (editDocumentContact) => editDocumentContact,
);

export const getStates = () => createSelector(
  selectStates,
  (states) => states,
);

export const getRegions = () => createSelector(
  selectRegions,
  (regions) => regions,
);

export const getEditDocumentRegions = () => createSelector(
  selectEditDocumentRegions,
  (editDocumentContact) => editDocumentContact,
);

export const getCounties = () => createSelector(
  selectCounties,
  (counties) => counties,
);

export const getEditDocumentCounties = () => createSelector(
  selectEditDocumentCounties,
  (editDocumentCounty) => editDocumentCounty,
);

export const getCities = () => createSelector(
  selectCities,
  (cities) => cities,
);
