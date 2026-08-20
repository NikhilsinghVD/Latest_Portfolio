import {screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {describe,expect,it} from 'vitest'
import {renderWithStore} from './test/renderWithStore'
import App from './App'
describe('App',()=>{it('renders portfolio navigation and opens settings',async()=>{renderWithStore(<App/>);expect(screen.getByRole('heading',{name:/Nikhilsingh\s*Dhandoriya/})).toBeInTheDocument();expect(screen.getByRole('region',{name:'Portfolio navigation'})).toBeInTheDocument();await userEvent.click(screen.getByRole('button',{name:'Settings'}));expect(screen.getByLabelText('Language')).toBeInTheDocument()});it('opens the experience dialog from Explore my work',async()=>{renderWithStore(<App/>);await userEvent.click(screen.getByRole('button',{name:'Explore my work'}));expect(screen.getByRole('dialog',{name:'Experience'})).toBeInTheDocument()});it('changes theme preference',async()=>{const {store}=renderWithStore(<App/>);await userEvent.click(screen.getByRole('button',{name:'Settings'}));await userEvent.click(screen.getByRole('button',{name:/Light/}));expect(store.getState().portfolio.theme).toBe('light')})})
