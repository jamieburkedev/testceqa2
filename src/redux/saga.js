import {
  all, takeEvery, call, put,
} from 'redux-saga/effects';
import { withAsync, api, azureAuth2 } from 'state-template';
// eslint-disable-next-line
import jwt_decode from 'jwt-decode';
// eslint-disable-next-line no-unused-vars
import { callMsGraphPicture } from 'state-template/dist/utils/azureAuth2';
import * as actions from './actions';
import * as C from './constants';

// Dummy data
import dummyUsers from '../dummyData/users.json';
import dummyBroadcasts from '../dummyData/broadcasts.json';
import dummyOrganizations from '../dummyData/organizations.json';
import dummyProjects from '../dummyData/projects.json';
import dummyDocumentTypes from '../dummyData/documentTypes.json';
// import dummyMyProjectDocuments from '../dummyData/projectDocuments.json';
import dummyDocuments from '../dummyData/documents.json';
import dummyDocumentAttachments from '../dummyData/documentAttachments.json';
import dummyStates from '../dummyData/states.json';
import dummyRegions from '../dummyData/regions.json';
import dummyCounties from '../dummyData/counties.json';
import dummyCities from '../dummyData/cities.json';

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

const dummyGetStatesAPI = () => {
  const states = dummyStates;

  return states;
};

export function* getStates() {
  yield put(actions.getStatesSuccess(dummyGetStatesAPI()));
}

const dummyGetRegionsAPI = () => {
  const regions = dummyRegions;

  return regions;
};

export function* getRegions() {
  yield put(actions.getRegionsSuccess(dummyGetRegionsAPI()));
}

const dummyGetCountiesAPI = () => {
  const counties = dummyCounties;

  return counties;
};

export function* getCounties() {
  yield put(actions.getCountiesSuccess(dummyGetCountiesAPI()));
}

const dummyGetMyDocumentsAPI = (input) => {
  const myDocuments = [];

  dummyDocuments.forEach((doc) => {
    if (input.authSelector) {
      if (doc.id === input.authSelector.id) {
        myDocuments.push(doc);
      }
    } else {
      if (input.search.criteria === '') {
        if (doc.id === input.id) {
          myDocuments.push(doc);
        }
      }

      const searchParams = input.search.criteria.split('=');
      // console.log(searchParams[0], searchParams[1]);

      if (searchParams[0] === 'schNumber') {
        if (doc.project.sch === Number(searchParams[1])) {
          myDocuments.push(doc);
        }
      } else
      if (searchParams[0] === 'projectNumber') {
        if (doc.project.id === Number(searchParams[1])) {
          myDocuments.push(doc);
        }
      }
    }
  });

  return myDocuments;
};

export function* getMyDocuments(input) {
  yield put(actions.getMyDocumentsSuccess(dummyGetMyDocumentsAPI(input.payload)));
}

const dummyGetDocumentAPI = (input) => {
  const foundProject = dummyDocuments.find((x) => x.project.id === Number(input.project));

  if (foundProject) {
    if (foundProject.id === Number(input.document)) {
      return foundProject;
    }
  }

  return null;
};

export function* getDocument(input) {
  yield put(actions.getDocumentSuccess(dummyGetDocumentAPI(input.payload)));
}

const dummyGetDocumentContactsAPI = (input) => {
  const foundProject = dummyDocuments.find((x) => x.project.id === Number(input.projectId));
  if (foundProject) {
    if (foundProject.id === Number(input.documentId)) {
      return foundProject.contacts;
    }
  }

  return [];
};

export function* getDocumentContacts(input) {
  yield put(actions.getDocumentContactsSuccess(dummyGetDocumentContactsAPI(input.payload)));
}

export function* getEditDocumentContact(input) {
  yield put(actions.getEditDocumentContactSuccess(input.payload));
}

const dummyGetEditDocumentRegionsAPI = (input) => {
  const foundProject = dummyDocuments.find((x) => x.project.id === Number(input.projectId));
  if (foundProject) {
    if (foundProject.id === Number(input.documentId)) {
      return foundProject.regions;
    }
  }

  return [];
};

export function* getEditDocumentRegions(input) {
  yield put(actions.getEditDocumentRegionsSuccess(dummyGetEditDocumentRegionsAPI(input.payload)));
}

const dummyGetEditDocumentCountiesAPI = (input) => {
  const foundProject = dummyDocuments.find((x) => x.project.id === Number(input.projectId));
  if (foundProject) {
    if (foundProject.id === Number(input.documentId)) {
      return foundProject.counties;
    }
  }

  return [];
};

export function* getEditDocumentCounties(input) {
  yield put(actions.getEditDocumentCountiesSuccess(dummyGetEditDocumentCountiesAPI(input.payload)));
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

const dummyGetDocumentTypesAPI = () => {
  const documentTypes = dummyDocumentTypes;

  return documentTypes;
};

export function* getDocumentTypes() {
  yield put(actions.getDocumentTypesSuccess(dummyGetDocumentTypesAPI()));
}

const dummyGetDocumentAttachmentsAPI = (input) => {
  const documentAttachments = [];

  dummyDocumentAttachments.forEach((doc) => {
    if (doc.projectId === input.projectId && doc.documentId === input.documentId) {
      documentAttachments.push(doc);
    }
  });

  return documentAttachments;
};

export function* getDocumentAttachments(input) {
  yield put(actions.getDocumentAttachmentsSuccess(dummyGetDocumentAttachmentsAPI(input.payload)));
}

export function* loginUser(input) {
  const foundUser = dummyUsers.find((user) => user.email === input.payload.email);
  if (foundUser) {
    sessionStorage.setItem('ceqa_auth', JSON.stringify(foundUser));
    input.payload.history.push('/home');
  }
  yield put(actions.getAuthSuccess(foundUser));
}

const dummyGetOrganizationsAPI = () => {
  const organizations = dummyOrganizations;
  return organizations;
};

export function* getOrganizations(input) {
  yield put(actions.getOrganizationsSuccess(dummyGetOrganizationsAPI(input)));
}

const dummyGetProjectsAPI = (parameters) => {
  const projects = dummyProjects;
  let selectedProjects = [];

  if (parameters && parameters.length > 0) {
    parameters.forEach((param) => {
      if (param.sch) {
        const project = dummyProjects.find((x) => Number(x.sch) === Number(param.sch));
        if (project) {
          selectedProjects.push(project);
        }
      }
    });
  } else {
    selectedProjects = projects;
  }

  return selectedProjects;
};

export function* getProjects(input) {
  yield put(actions.getProjectsSuccess(dummyGetProjectsAPI(input.payload)));
}

const dummyGetCitiesAPI = () => {
  const cities = dummyCities;

  return cities;
};

export function* getCities() {
  yield put(actions.getCitiesSuccess(dummyGetCitiesAPI()));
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
    yield getOrganizations();
    yield getDocumentTypes();
    yield getStates();
    yield getRegions();
    yield getCounties();
    yield getCities();
  }
}

export default function* exampleSaga() {
  yield all([
    takeEvery(C.GET_EXAMPLE_DATA, withAsync(getExampleData)),
    takeEvery(C.INIT_APP, withAsync(initApp)),
    takeEvery(C.GET_AUTH, withAsync(getAuth)),
    takeEvery(C.GET_BROADCASTS, withAsync(getBroadcasts)),
    takeEvery(C.GET_MY_DOCUMENTS, withAsync(getMyDocuments)),
    takeEvery(C.LOGIN_USER, withAsync(loginUser)),
    takeEvery(C.GET_DOCUMENT_TYPES, withAsync(getDocumentTypes)),
    takeEvery(C.GET_ORGANIZATIONS, withAsync(getOrganizations)),
    takeEvery(C.GET_PROJECTS, withAsync(getProjects)),
    takeEvery(C.GET_DOCUMENT, withAsync(getDocument)),
    takeEvery(C.GET_DOCUMENT_ATTACHMENTS, withAsync(getDocumentAttachments)),
    takeEvery(C.GET_DOCUMENT_CONTACTS, withAsync(getDocumentContacts)),
    takeEvery(C.GET_EDIT_DOCUMENT_CONTACT, withAsync(getEditDocumentContact)),
    takeEvery(C.GET_STATES, withAsync(getStates)),
    takeEvery(C.GET_REGIONS, withAsync(getRegions)),
    takeEvery(C.GET_EDIT_DOCUMENT_REGIONS, withAsync(getEditDocumentRegions)),
    takeEvery(C.GET_COUNTIES, withAsync(getCounties)),
    takeEvery(C.GET_EDIT_DOCUMENT_COUNTIES, withAsync(getEditDocumentCounties)),
    takeEvery(C.GET_CITIES, withAsync(getCities)),
  ]);
}
