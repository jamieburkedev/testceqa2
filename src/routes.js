import HomePage from 'containers/HomePage';
import HelpPage from 'containers/HelpPage';
import AuthHomePage from 'containers/AuthHomePage';
import NotFoundPage from 'containers/NotFoundPage';
import SignInPage from 'containers/SignInPage';
import DocumentsPage from 'containers/DocumentsPage';
import CreateDocumentPage from 'containers/CreateDocumentPage';
import DocumentDetailsPage from 'containers/DocumentDetailsPage';

export const HeaderRoutes = (auth) => {
  const routes = [];
  const authHomePage = {
    key: 'AuthHomePage',
    name: 'Home',
    path: '/home',
    icon: 'ca-gov-icon-home',
  };

  const homePage = {
    key: 'home',
    name: 'Home',
    path: '/',
    icon: 'ca-gov-icon-home',
  };

  const documents = {
    key: 'documents',
    name: 'Documents',
    path: '/documents',
    icon: 'ca-gov-icon-file',
  };

  const administration = {
    key: 'admin',
    name: 'Admin',
    path: '/',
    icon: 'ca-gov-icon-gear',
  };

  const helpPage = {
    key: 'help',
    name: 'Help',
    path: '/help',
    icon: 'ca-gov-icon-question-line',
  };

  // This control which icons(s) a user sees.  Very helpful if developing an application which has roles.
  if (auth && auth.isAuthenticated) {
    routes.push(authHomePage);
    routes.push(documents);
    if (auth.isSuperUser || auth.isAgencyAdmin) {
      routes.push(administration);
    }
    routes.push(helpPage);
  } else {
    routes.push(homePage);
  }

  return routes;
};

export const Routes = (auth) => {
  const routes = [];

  const homePage = {
    key: 'home',
    name: 'Home',
    exact: true,
    path: '/',
    component: HomePage,
    hidden: true,
  };

  const signInPage = {
    key: 'signIn',
    name: 'Sign In',
    exact: true,
    path: '/sign-in',
    component: SignInPage,
    hidden: true,
  };

  const authHomePage = {
    key: 'authHomePage',
    exact: true,
    path: '/home',
    component: AuthHomePage,
    hidden: true,
  };

  const documentsPage = {
    key: 'documents',
    name: 'Documents',
    exact: true,
    path: '/documents',
    component: DocumentsPage,
    hidden: true,
  };

  const createDocumentPage = {
    key: 'createDocuments',
    name: 'Dreate Documents',
    exact: true,
    path: '/documents/create',
    component: CreateDocumentPage,
    hidden: true,
  };

  const documentDetailsPage = {
    key: 'createDocuments',
    name: 'Dreate Documents',
    // exact: true,
    path: '/documents/details/:project/:document',
    component: DocumentDetailsPage,
    hidden: true,
  };

  const helpPage = {
    key: 'help',
    name: 'Help',
    exact: true,
    path: '/help',
    component: HelpPage,
    hidden: true,
  };

  const notFoundPage = {
    key: '404',
    name: '404',
    path: '/not-found',
    component: NotFoundPage,
    hidden: true,
  };

  // This control which pages a user has accsss to.  Very helpful if developing an application which has roles.
  if (auth && auth.isAuthenticated) {
    routes.push(authHomePage);
    routes.push(helpPage);
    routes.push(documentsPage);
    routes.push(createDocumentPage);
    routes.push(documentDetailsPage);
  } else {
    routes.push(homePage);
    routes.push(signInPage);
  }

  routes.push(notFoundPage);

  return routes;
};
