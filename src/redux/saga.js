import {
  all, takeEvery, call, put,
} from 'redux-saga/effects';
import { withAsync, api, azureAuth2 } from 'state-template';
import jwt_decode from 'jwt-decode';
import * as actions from './actions';
import * as C from './constants';

// Dummy data
import dummyUsers from '../dummyData/users.json';
import dummyBroadcasts from '../dummyData/broadcasts.json';
// import dummyOrganizations from '../dummyData/organizations.json';
// import dummyMyProjects from '../dummyData/projects.json'
// import dummyDocumentTypes from '../dummyData/documentTypes.json';
// import dummyMyProjectDocuments from '../dummyData/projectDocuments.json';
// import dummyDocument from '../dummyData/document.json'

const { EXAMPLE_API, AUTHENTICATION_TYPES } = window.config;

export function* getExampleData() {
  const url = `${EXAMPLE_API}/todos`;
  try {
    const data = yield call(api.request, url);
    yield put(actions.getExampleDataSuccess(data));
  } catch (error) {
    yield put(actions.getExampleDataSuccess(error));
  }
}

export function* getAuth(input) {
  yield put(actions.getAuthSuccess(input));
}

const dummyGetBroadcastAPI = () => {
  const broadcasts = dummyBroadcasts;

  return broadcasts;
};

export function* getBroadcasts() {
  yield put(actions.getBroadcastsSuccess(dummyGetBroadcastAPI()));
}

export function* appMsalToken(input) {
  const { apiScopes, msalConfig } = input.payload;

  const app = {
    scopes: apiScopes,
    account: msalConfig.msalInstance.accounts[0],
  };

  let accessToken = null;

  yield msalConfig.msalInstance.instance.acquireTokenSilent(app).then((response) => {
    accessToken = response.accessToken;
  }).catch(() => {
    // eslint-disable-next-line no-console
    msalConfig.msalInstance.instance.acquireTokenSilent(app).then((response) => {
      accessToken = response.accessToken;
    });
  });

  return accessToken;
}

export function* loginUser(input) {
  const foundUser = dummyUsers.find((user) => user.email === input.payload.email);
  if (foundUser) {
    sessionStorage.setItem('ceqa_auth', JSON.stringify(foundUser));
    input.payload.history.push('/home');
  }
  yield put(actions.getAuthSuccess(foundUser));
}

export function* initApp(input) {
  const { authenticationMode, msalConfig } = input.payload;

  if (authenticationMode === AUTHENTICATION_TYPES.MSAL) {
    let graphData = null;
    let appAccessToken = null;

    if (msalConfig.msalInstance.isAuthenticated) {
      graphData = yield azureAuth2.callMsGraph(msalConfig);
      appAccessToken = yield appMsalToken(input);

      if (graphData) {
        graphData.isAuthenticated = true;
        graphData.appAccessToken = appAccessToken;

        graphData.roles = jwt_decode(appAccessToken).roles;
        yield getAuth(graphData);
      }
    }
  }

  if (authenticationMode === AUTHENTICATION_TYPES.CUSTOM) {
    const user = sessionStorage.getItem('ceqa_auth');
    if (user) {
      yield getAuth(JSON.parse(user));
    }
  }
}

export default function* exampleSaga() {
  yield all([
    takeEvery(C.GET_EXAMPLE_DATA, withAsync(getExampleData)),
    takeEvery(C.INIT_APP, withAsync(initApp)),
    takeEvery(C.GET_AUTH, withAsync(getAuth)),
    takeEvery(C.GET_BROADCASTS, withAsync(getBroadcasts)),
    takeEvery(C.LOGIN_USER, withAsync(loginUser)),
  ]);
}
