// import { createMuiTheme } from '@material-ui/core/styles';
import { createTheme } from '@material-ui/core/styles';

const stepperTheme = createTheme({
  overrides: {
    MuiStepIcon: {
      root: {
        '&$completed': {
          color: '#194949',
        },
        '&$active': {
          color: '#5da28c',
        },
      },
      active: {},
      completed: {},
    },
  },
});

const theme = {
  stepperTheme,
};

export default theme;
