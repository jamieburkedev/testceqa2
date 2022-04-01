import React from 'react';
import CreateDocumentPageContent from './components/CreateDocumentPageContent';

const CreateDocumentPage = () => (
  <CreateDocumentPageContent
    refresh={Math.random()}
  />
);

export default CreateDocumentPage;
