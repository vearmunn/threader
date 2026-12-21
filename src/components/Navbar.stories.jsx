
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import Navbar from './Navbar';

const mockStore = {
  getState: () => ({}),
  dispatch: (action) => {
    console.log('Dispatched action:', action);
    return action;
  },
  subscribe: () => () => {},
};

export default {
  title: 'Components/Navbar',
  component: Navbar,
  decorators: [
    (Story) => (
      <Provider store={mockStore}>
        <MemoryRouter initialEntries={['/']}>
          <Story />
        </MemoryRouter>
      </Provider>
    ),
  ],
};

export const Default = {};
