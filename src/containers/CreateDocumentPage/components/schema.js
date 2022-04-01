export const newProjectSchema = {
  type: {
    required: true,
    name: 'projectRadioButtons',
    label: 'Type of Project',
  },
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
};

export const existingProject = {
  required: true,
  name: 'existingProject',
  label: 'Find Existing Project by SCH Number',
  placeholder: 'Example: 2019049166',
  minLength: 8,
  maxLength: 10,
};

export const documentSchema = {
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
  },
  description: {
    required: true,
    name: 'documentDescription',
    label: 'Document Description',
    tag: 'textarea',
  },
  presentLandUse: {
    required: true,
    name: 'presentLandUse',
    label: 'Present Land Use',
    tag: 'textarea',
  },
};

export default { newProjectSchema, existingProject, documentSchema };
