# State Template Starter

This is a starter repo for projects using the [state-template](https://odibpas.visualstudio.com/React%20State%20Template/_git/React%20State%20Template) package.

## About
This project uses [create-react-app](https://github.com/facebook/create-react-app) as it's foundation, refer to their documentation for issues related to webpack/bundling, extending configurations, etc. 

It also uses the [state-template](https://www.npmjs.com/package/state-template) package as the framework for building [CA State Template](http://template.webstandards.ca.gov/sample/) styled react websites, refer to their documentation for issues related to available components and requirements.

## Quick Start
1. **Clone the Repo**: `git clone https://odibpas.visualstudio.com/React%20State%20Template/_git/React%20State%20Template%20Starter state-template-starter`
2. **Install Dependencies**: `npm install`
3. **Start Locally**: `npm run start` then navigate to http://localhost:3000

## Running Locally
Use `npm run start -- <ENV>`, where `<ENV>` is the environment target. 
This will start the project at http://localhost:3000.

For example, use `npm run start -- production` to start the application using the `config.production.js` config variables. 

## Building
Use `npm run build` to build the project for production, using the `config.production.js` runtime variables. 

Use `npm run build -- development` to build the project for the development environment, using the `config.development.js` runtime variables.

The output will be placed in the `/build` folder.

## Testing
Use `npm run test` to perform a single run of all files with a test coverage report.

Use `npm run test:watch` to rerun tests on only files changed (by default) after every file save. To update snapshots, use this command and press `u`.

Build variables from the `.env` are used when running tests and mocked runtime variables are in src/setupTests.js.

### Build Variables
Do not add any secret values to these files, such as API keys.

Add any and all build variables to the `.env` file.

To configure overrides for a given environment, create a `.env.<ENV>.local` file, such as `.env.development.local`. This file will not be added to version control and can therefore contain secrets such as API keys.

**create-react-app** requires all environment variables to be prefixed with `REACT_APP_`, for example use `REACT_APP_API_URL` instead of `API_URL`. Environment variables without the prefix will be stripped out. Refer to create-react-app's [env var documentation](https://create-react-app.dev/docs/adding-custom-environment-variables/) for more details on how it handles them.

### Runtime Variables
Do not add any secret values to these files, such as API keys.

Add any and all runtime variables to the `config.<ENV>.js` files in the config folder and the `config.js` file in the public folder. 

file | environment
-|-
config.production.js | for running in production
config.test.js | for running in uat
config.development.js | for running in development
config.local.js | for running locally

Prior to running or building, these configuration files will be copied to the public folder as `config.js`.

## Polyfills (IE...)
This project by default loads the `react-app-polyfill` package for IE11 support, in the `src/index.js` file.