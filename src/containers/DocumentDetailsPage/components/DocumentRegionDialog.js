import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { Button, ButtonRow, Form as ReduxForm, FieldCheckboxes } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import { createStructuredSelector } from 'reselect';
import * as selectors from 'redux/selectors';
import * as actions from 'redux/actions';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';
import schema from './schema';

export const DocumentRegionDialog = (props) => {
  const {
    display,
    closeDialog,
    regionsSelector,
    editDocumentRegionsSelector,
    editDocumentRegionsDispatch,
    details,
  } = props;

  // const { region } = schema;
  const [open, setOpen] = useState(false);

  const initialValues = {};

  useEffect(() => {
    editDocumentRegionsDispatch({ projectId: details.project.id, documentId: details.id });

    // eslint-disable-next-line
    }, []);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  if (editDocumentRegionsSelector && editDocumentRegionsSelector.length > 0) {
    const regions = [];
    editDocumentRegionsSelector.forEach((region) => {
      regions.push(region.id.toString());
    });
    initialValues.regions = regions;
  }

  const handleClose = () => {
    setOpen(false);
    closeDialog();
  };

  const submit = () => {
    // eslint-disable-next-line no-console
    console.log('call saga to update regions');
  };

  return (
    <Dialog
      open={open}
      maxWidth={'sm'}
      style={{ zIndex: 3000 }}
      fullWidth
      id={'dialogId'}
    >
      <ReduxForm
        form={'documentRegionsDialog'}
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
              <h1>Edit Regions</h1>
            </Grid>
          </Grid>
          <FieldCheckboxes
            {...schema.region.region}
            options={regionsSelector}
          />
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

DocumentRegionDialog.propTypes = {
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,
  regionsSelector: T.array,
  editDocumentRegionsSelector: T.array,
  editDocumentRegionsDispatch: T.func.isRequired,
  details: T.object.isRequired,
};

DocumentRegionDialog.defaultProps = {
  regionsSelector: null,
  editDocumentRegionsSelector: null,
};

export const mapStateToProps = createStructuredSelector({
  editDocumentRegionsSelector: selectors.getEditDocumentRegions(),
  regionsSelector: selectors.getRegions(),
});

export const mapDispatchToProps = (dispatch) => ({
  editDocumentRegionsDispatch: (params) => dispatch(actions.getEditDocumentRegions(params)),
});

const usingRouter = withRouter(DocumentRegionDialog);
const usingRedux = connect(mapStateToProps, mapDispatchToProps)(usingRouter);
export default usingRedux;
