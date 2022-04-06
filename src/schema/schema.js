const schema = {
  project: {
    title: {
      required: true,
      name: 'projectTitle',
      label: 'Project Title',
    },
    description: {
      required: true,
      name: 'projectDescription',
      label: 'Project Description',
      tag: 'textarea',
    },
    documentType: {
      label: 'React Select Label',
      required: true,
      name: 'documentType',
    },
  },
  document: {
    documentType: {
      label: 'Select Document Type',
      required: true,
      name: 'documentType',
    },
    documentSubType: {
      label: 'Select Document SubType',
      name: 'documentSubType',
    },
    receivedDate: {
      label: 'Received Date',
      name: 'receivedDate',
      required: true,
    },
    title: {
      required: true,
      name: 'documentTitle',
      label: 'Document Title',
      length: 256,
    },
    description: {
      required: true,
      name: 'documentDescription',
      label: 'Document Description',
      tag: 'textarea',
      length: 256,
    },
    presentLandUse: {
      required: true,
      name: 'presentLandUse',
      label: 'Present Land Use',
      tag: 'textarea',
    },
  },
};

export default schema;
