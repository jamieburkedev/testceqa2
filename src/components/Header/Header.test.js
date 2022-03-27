import React from 'react';
import { shallow } from 'enzyme';
import { UtilityHeader } from 'state-template';
import Header, { displayEnvironment } from './Header';

const props = {
  isSettingsOpen: false,
  toggleSettingsOpen: jest.fn(),
  isSettingsOpen: false,
};

let wrapper;
describe('Header', () => {
  it('should render correctly', () => {
    wrapper = shallow(<Header {...props} />);
    expect(wrapper).toMatchSnapshot();
  });

  it('should render localhost header', () => {
    delete global.window.config;
    global.window.config = { ENVIRONMENT: 'localhost' };
    wrapper = shallow(<Header {...props} />);
    expect(wrapper).toMatchSnapshot();
    delete global.window.config;
  });

  it('should render development header', () => {
    delete global.window.config;
    global.window.config = { ENVIRONMENT: 'development' };
    wrapper = shallow(<Header {...props} />);
    expect(wrapper).toMatchSnapshot();
    delete global.window.config;
  });

  it('should render user acceptance header', () => {
    delete global.window.config;
    global.window.config = { ENVIRONMENT: 'user acceptance' };
    wrapper = shallow(<Header {...props} />);
    expect(wrapper).toMatchSnapshot();
    delete global.window.config;
  });
});
