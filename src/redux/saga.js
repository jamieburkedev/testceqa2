import {
  all, takeEvery, call, put
} from 'redux-saga/effects';
import { withAsync, api, azureAuth2 } from 'state-template';
import jwt_decode from 'jwt-decode';
import * as actions from './actions';
import * as C from './constants';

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

export function* appMsalToken(input) {
  const { apiScopes, msalConfig } = input.payload;

  const app = {
    scopes: apiScopes,
    account: msalConfig.msalInstance.accounts[0],
  };

  let accessToken = null;

  yield msalConfig.msalInstance.instance.acquireTokenSilent(app).then((response) => {
    accessToken = response.accessToken;

  }).catch((e) => {
    // eslint-disable-next-line no-console
    msalConfig.msalInstance.instance.acquireTokenSilent(app).then((response) => {
      accessToken = response.accessToken;
    });
  });

  return accessToken;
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
}

export default function* exampleSaga() {
  yield all([
    takeEvery(C.GET_EXAMPLE_DATA, withAsync(getExampleData)),
    takeEvery(C.INIT_APP, withAsync(initApp)),
    takeEvery(C.GET_AUTH, withAsync(getAuth)),
  ]);
}
