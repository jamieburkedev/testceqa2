window.config = {
  // Diplays LOCALHOST on all pages
  ENVIRONMENT: 'localhost',
  EXAMPLE_API: 'https://jsonplaceholder.typicode.com',
  AUTHENTICATION_METHOD: 'custom',
  AUTHENTICATION_TYPES: {
    NONE: 'none',
    MSAL: 'msal',
    CUSTOM: 'custom',
  },
  FOOTER_LINKS: [
    {
      href: 'https://www.ca.gov/use/',
      text: 'Conditions of Use',
    },
    {
      href: 'https://www.ca.gov/privacy-policy/',
      text: 'Privacy Policy',
    },
    {
      href: 'https://www.ca.gov/accessibility/',
      text: 'Accesibility',
    },
    {
      href: 'https://cdt.ca.gov/support/',
      text: 'Contact Us',
    },
    {
      to: '/terms-of-service',
      text: 'Terms',
    },
  ],
  CONTACT_LINK: {
    href: 'https://cdt.ca.gov/support/',
    text: 'Contact Us',
  },
  UNAUTH_PAGES: [
    '/', '/form', '/help', '/data',
  ],
  AUTH_PAGES: [
    '/home', '/form', '/help', '/data', '/documents', '/documents/create', '/documents/details',
  ],
  MSAL: {
    // The client id of the application.  The id is located the "app registration".
    CLIENT_ID: 'f1e4316e-b7a7-4b08-8413-20a012f8d535',
    // The authority for the Azure Active Directory or Azure Active Directory B2C instance.
    AUTHORITY: 'https://login.microsoftonline.com/52b26be4-7f5d-4e1c-baed-8cf75b7570d5/',
    // A redirect URI, or reply URL, is the location where the authorization server sends the user once the app
    //  has been successfully authorized and granted an authorization code or access token. The authorization server
    //  sends the code or token to the redirect URI,
    // NOTE: This should be the URL for the authenticated (protected) route.  If an unauthenticated route is specified,
    // the current architecture will initally route the unauthenticated route, then to the authenticated route.  In Azure,
    // the set the redirect uri in the "app registration".
    REDIRECT_URI: 'http://localhost:3000/home',
    // The post logout redirect uri for the application.  Normally, the unauthenticated home page.
    POST_LOGOUT_REDIRECT_URI: 'http://localhost:3000',
    // Gets or sets whether or not to navigate to the login request url after a successful login. Set to false to
    //  navigate authenticated login page
    NAVIGATE_TO_LOGIN_REQUEST_URL: false,
    CACHE_LOCATION: 'sessionStorage',
    STORE_AUTH_STATE_IN_COOKIE: false,
    // Used to get the authenticated user's information.
    GRAPH_ME_ENDPOINT: 'https://graph.microsoft.com/v1.0/me',
    SCOPES: [
      'user.read',
    ],
  },

  // The following are required to connect to the application API
  APP_API: 'https://as-cdt-pub-vip-bars-ww-d-002-development.azurewebsites.net',
  APP_ID: 'f1e4316e-b7a7-4b08-8413-20a012f8d535',
  AUTHORITY: 'https://login.microsoftonline.com/52b26be4-7f5d-4e1c-baed-8cf75b7570d5/',
  SCOPES: [
    'user.read',
  ],
  API_SCOPES: [
    'https://ca.gov/Requests.Read',
    'https://ca.gov/Employees.Read',
    'https://ca.gov/Lookups.Read',
    'https://ca.gov/Requests.Create',
  ],
  DOCUMENT_STATUS: {
    UNSUBMITTED: 1,
    SUBMITTED: 2,
    RECEIVED: 3,
    RECALL_REQUESTED: 4,
    ARCHIVED: 5,
    DELETED: 6,
    PUBLISHED: 255,
  },
  DOCUMENT_TYPE: {
    NOD: 1,
    NOE: 2,
    NOC: 10,
  },
};
