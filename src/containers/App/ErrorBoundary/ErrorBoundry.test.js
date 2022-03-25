import React from 'react';
import { shallow } from 'enzyme';
import ErrorBoundary from './ErrorBoundary'

const props = {};

let wrapper;
describe('Header', () => {
  beforeEach(() => {
    wrapper = shallow(<ErrorBoundary {...props} />);
  });

  it('should render', () => {
    expect(wrapper).toMatchSnapshot();
  });
});
