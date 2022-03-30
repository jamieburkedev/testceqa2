import React from 'react';
import DocumentsPageContent from './components/DocumentsPageContent';

const HelpPage = () => (
  <>
    <DocumentsPageContent
      refresh={Math.random()}
    />
  </>
);

export default HelpPage;
