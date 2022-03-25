import HomePage from 'containers/HomePage';
import HelpPage from 'containers/HelpPage';
import FormPage from 'containers/FormPage';
import DataPage from 'containers/DataPage';
import AuthHomePage from 'containers/AuthHomePage';
import NotFoundPage from 'containers/NotFoundPage';

export const HeaderRoutes = (auth) => {
  const routes = [];
  const authHomePage = {
    key: 'AuthHomePage',
    name: 'Auth Home',
    path: '/home',
    icon: 'ca-gov-icon-home',
  };

  const homePage = {
    key: 'home',
    name: 'Home',
    path: '/',
    icon: 'ca-gov-icon-home',
  };

  const formPage = {
    key: 'form',
    name: 'Form',
    path: '/form',
    icon: 'ca-gov-icon-pencil-edit',
  };

  const helpPage = {
    key: 'help',
    name: 'Help',
    path: '/help',
    icon: 'ca-gov-icon-question-line',
  };

  const dataPage = {
    key: 'data',
    name: 'Data',
    path: '/data',
    icon: 'ca-gov-icon-time',
  };

  // This control which icons(s) a user sees.  Very helpful if developing an application which has roles.
  if (auth && auth.isAuthenticated) {
    routes.push(authHomePage);
  } else {
    routes.push(homePage);
  }

  routes.push(formPage);
  routes.push(helpPage);
  routes.push(dataPage);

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

  const authHomePage = {
    key: 'authHomePage',
    exact: true,
    path: '/home',
    component: AuthHomePage,
    hidden: true,
  };

  const formPage = {
    key: 'form',
    name: 'Form',
    exact: true,
    path: '/form',
    component: FormPage,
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

  const dataPage = {
    key: 'data',
    name: 'Data',
    exact: true,
    path: '/data',
    component: DataPage,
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
  } else {
    routes.push(homePage);
  }

  routes.push(formPage);
  routes.push(helpPage);
  routes.push(dataPage);
  routes.push(notFoundPage);

  return routes;
};
