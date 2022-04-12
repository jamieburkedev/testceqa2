import React, { useEffect, useState } from 'react';
import T from 'prop-types';
import { FieldFile, Button, ButtonRow, Form as ReduxForm } from 'state-template';
import { Dialog, DialogContent } from '@material-ui/core';
import { withRouter } from 'react-router-dom';
import { connect } from 'react-redux';
import InfoSharpIcon from '@mui/icons-material/InfoSharp';
import { Grid } from '@mui/material';

export const DocumentAttachmentsAddDialog = (props) => {
  const {
    display,
    closeDialog,
  } = props;
  let fileReader;

  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (display === true) {
      setOpen(true);
    }
  }, [display]);

  const handleClose = () => {
    setOpen(false);
    closeDialog('documentAttachmentsAddDialog');
  };

  const handleFileRead = () => {
    // const content = fileReader.result;

    // processFile(content);
    // handleUploadClose();

    // if (fileContainsErrors) {
    //   handleErrorOpen();
    // } else {
    //   handleConfirmOpen();
    // }
  };

  const handleFileChosen = () => {
    const file = document.querySelector('input[type=file]').files[0];
    // eslint-disable-next-line no-console
    console.log(document.querySelector('input[type=file]').files.length);
    fileReader = new FileReader();
    fileReader.onloadend = handleFileRead;
    fileReader.readAsText(file);
  };

  return (
    <Dialog
      open={open}
      maxWidth={'lg'}
      style={{ zIndex: 3000 }}
      fullWidth
      id={'dialogId'}
    >
      <ReduxForm
        form={'documentAttachmentAddDialog'}
        onSubmit={() => handleFileChosen()}
      >
        <DialogContent dividers>
          <Grid container direction={'row'} alignItems={'center'} style={{ marginTop: '-30px' }}>
            <Grid item>
              <InfoSharpIcon
                style={{ fontSize: 70, paddingRight: '10px', color: '#d3d3d3' }}
              />
            </Grid>
            <Grid item>
              <h1>Attachments</h1>
            </Grid>
          </Grid>

          <FieldFile
            required
            multiple
            name={'current'}
            label={'Attachment'}
            accept={'.jpg,.jepg,.png,.gif,.pdf,.doc,.docx,.xls,.xlsx,.zip,.html,.txt,.csv'}
          />
          <ButtonRow style={{ textAlign: 'right' }}>
            <Button
              className={'btn-custom-teal-outline'}
              onClick={handleClose}
              name={'close'}
              style={{ marginRight: '5px' }}
            >
              Close
            </Button>
            <Button
              type={'submit'}
              className={'btn-custom-teal-outline'}
            >
              Upload
            </Button>
          </ButtonRow>
          <strong>Note:</strong>
          {' '}
          Attachments will be published on the portal with this document. Any attachment submitted through CEQA Submit must be made accessible to those with disabilities. The Governor’s Office of Planning and Research (OPR) accepts no responsibility for the content or accessibility of this document.
          <br />
          <br />
          <strong>To Prevent Delays:</strong>
          <ul>
            <li>
              Ensure the
              {' '}
              <a href={'https://opr.ca.gov/sch/document-submission.html'}>required</a>
              {' '}
              documents are uploaded
            </li>
            <li>Ensure all supporting documents are uploaded in a single submission</li>
            <li>Ensure all uploads are categorized correctly</li>
            <li>
              Ensure all
              {' '}
              <strong>uploads</strong>
              {' '}
              and
              {' '}
              <strong>scanned</strong>
              {' '}
              documents are
              {' '}
              <a href={'https://www.google.com/search?q=Optical+character+recognition'}>Optical Character Recognition</a>
              {' '}
              (OCR)
            </li>
            <li>
              Drag and drop functionality does not work for folders. If required, create an archive (example...
              <a href={'https://www.google.com/search?q=What+is+a+zip+folder'}>A zip folder</a>
              )
            </li>
            <li>
              Reference the
              {' '}
              <a href={'https://opr.ca.gov/sch/docs/CEQA_Database_User_Guide.pdf'} target={'_blank'} rel={'noopener noreferrer'}>CEQA Database User Guide</a>
              {' '}
              (Quick Resource Guide section)
            </li>
          </ul>
        </DialogContent>
      </ReduxForm>
    </Dialog>
  );
};

DocumentAttachmentsAddDialog.propTypes = {
  display: T.bool.isRequired,
  closeDialog: T.func.isRequired,

};

DocumentAttachmentsAddDialog.defaultProps = {

};

const usingRouter = withRouter(DocumentAttachmentsAddDialog);
const usingRedux = connect(null, null)(usingRouter);
export default usingRedux;
