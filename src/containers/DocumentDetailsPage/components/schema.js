const contact = {
  fullName: {
    name: 'fullName',
    label: 'Full Name',
    placeholder: 'example...John Doe',
    required: true,
  },
  phone: {
    name: 'phone',
    label: 'Phone',
    placeholder: 'example...9165551212 ext. 123',
    required: true,
  },
  email: {
    name: 'email',
    label: 'Email',
    placeholder: 'example...john.doe@agency.gov',
  },
  authority: {
    name: 'authority',
    label: 'Authority',
    placeholder: 'Enter contact\'s Agency or Firm',
    required: true,
  },
  address1: {
    name: 'address1',
    label: 'Address 1',
    placeholder: 'example...123 A Street',
    required: true,
  },
  address2: {
    name: 'address2',
    label: 'Address 2',
  },
  city: {
    name: 'city',
    label: 'City',
    placeholder: 'example...Sacramento',
    required: true,
  },
  state: {
    name: 'state',
    label: 'State',
    placeholder: 'Select a State',
    required: true,
  },
  zipCode: {
    name: 'zipCode',
    label: 'Zip Code',
    placeholder: 'example...95814',
    minLength: 5,
    maxLength: 5,
    required: true,
  },
};

const region = {
  region: {
    name: 'regions',
    label: 'Regions: (Select all that apply)',
  },
};

const county = {
  county: {
    name: 'counties',
    label: 'Counties: (Select all that apply)',
  },
};

export default { contact, region, county };
