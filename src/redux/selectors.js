import { createSelector } from 'reselect';

export const selectDomain = (state) => state.reducer;
export const selectExampleData = (state) => selectDomain(state).exampleData;
export const selectLastFetched = (state) => selectDomain(state).lastFetched;
export const selectAuth = (state) => selectDomain(state).auth;
export const selectGetAuth = (state) => selectDomain(state).getAuth;
export const selectBroadcasts = (state) => selectDomain(state).broadcasts;
export const selectMyDocuments = (state) => selectDomain(state).myDocuments;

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
