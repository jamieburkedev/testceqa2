import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { FieldReactSelect, Button, ButtonRow, Form as ReduxForm } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';
import { getFormValues, formValueSelector } from 'redux-form';
import schema from './schema';

const DisplayCities = ({ counties, cities }) => {
  const citiesList = [];

  if (counties !== null && counties.length > 0) {
    counties.forEach((county) => {
      const countyId = Number(county.value);

      const city = (
        <div className={'col-md-6'} key={Number(county.value) - 1}>
          <FieldReactSelect
            name={`countyCityId-${countyId}`}
            label={county.label}
            isMulti
            options={cities[countyId - 1].cities}
            menuPlacement={'top'}
            styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
          />
        </div>
      );
      citiesList.push(city);
    });
  }

  return citiesList;
};

export const DocumentCountyDialog = (props) => {
  const {
    display,
    closeDialog,
    countiesSelector,
    citiesSelector,
    editDocumentCountiesSelector,
    editDocumentCountiesDispatch,
    details,
    formValues,
  } = props;

  // const { region } = schema;
  const [open, setOpen] = useState(false);

  const counties = [];

  const initialValues = {};

  useEffect(() => {
    editDocumentCountiesDispatch({ projectId: details.project.id, documentId: details.id });

    // eslint-disable-next-line
    }, []);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  if (editDocumentCountiesSelector && editDocumentCountiesSelector.length > 0) {
    editDocumentCountiesSelector.forEach((county) => {
      counties.push({ value: county.id.toString(), label: county.name });

      if (county.cities && county.cities.length > 0) {
        initialValues[`countyCityId-${county.id}`] = county.cities;
      }
    });
    initialValues.counties = counties;
  }

  const handleClose = () => {
    setOpen(false);
    closeDialog();
  };

  const submit = () => {
    // eslint-disable-next-line no-console
    console.log('call saga to update counties');
  };

  // if (formValues && formValues.counties && formValues.counties.length > 0) {
  //   console.log(formValues.counties);
  //   if (formValues.counties.find((county) => county.value === '34')) {
  //     console.log('Sacramento');
  //   }
  // }

  return (
    <Dialog
      open={open}
      maxWidth={'lg'}
      style={{ zIndex: 3000 }}
      fullWidth
      id={'dialogId'}
    >
      <ReduxForm
        form={'documentCountiesDialog'}
        onSubmit={submit}
        initialValues={initialValues}
      >
        <DialogContent dividers>
          <Grid container direction={'row'} alignItems={'center'} style={{ marginTop: '-30px' }}>
            <Grid item>
              <InfoSharpIcon
                style={{ fontSize: 70, paddingRight: '10px', color: '#d3d3d3' }}
              />
            </Grid>
            <Grid item>
              <h1>Edit Counties and Cities</h1>
            </Grid>
          </Grid>
          <h2>Counties</h2>
          <FieldReactSelect
            {...schema.county.county}
            isMulti
            options={countiesSelector}
            styles={{ menuPortal: (base) => ({ ...base, zIndex: 9999 }) }}
          />
          {formValues && formValues.counties && formValues.counties.length > 0 ? <h2>Cities</h2> : null}
          <div className={'row'}>
            <DisplayCities
              counties={formValues != null ? formValues.counties : []}
              cities={citiesSelector}
            />
          </div>
          <ButtonRow style={{ textAlign: 'right' }}>
            <Button
              className={'btn-custom-teal-outline'}
              onClick={handleClose}
              name={'close'}
              style={{ marginRight: '5px' }}
            >
              Cancel
            </Button>
            <Button
              type={'submit'}
              className={'btn-custom-teal-outline'}
            >
              Save
            </Button>
          </ButtonRow>
        </DialogContent>
      </ReduxForm>
    </Dialog>
  );
};

DocumentCountyDialog.propTypes = {
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  countiesSelector: T.array,
  citiesSelector: T.array,
  editDocumentCountiesSelector: T.array,
  editDocumentCountiesDispatch: T.func.isRequired,
  details: T.object.isRequired,
};

DocumentCountyDialog.defaultProps = {
  countiesSelector: null,
  citiesSelector: null,
  editDocumentCountiesSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  editDocumentCountiesSelector: selectors.getEditDocumentCounties(),
  countiesSelector: selectors.getCounties(),
  citiesSelector: selectors.getCities(),
  formValues: getFormValues('documentCountiesDialog'),
});

export const mapDispatchToProps = (dispatch) => ({
  editDocumentCountiesDispatch: (params) => dispatch(actions.getEditDocumentCounties(params)),
});

const usingRouter = withRouter(DocumentCountyDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
