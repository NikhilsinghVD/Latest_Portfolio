import {screen} from '@testing-library/react'
import {describe,expect,it} from 'vitest'
import {renderWithStore} from '../../test/renderWithStore'
import {LocalizedOptionContent} from './LocalizedOptionContent'
describe('LocalizedOptionContent',()=>{it('renders role summaries and verified projects',()=>{renderWithStore(<LocalizedOptionContent section="experience"/>);expect(screen.getByText('Pearson')).toBeInTheDocument();expect(screen.getByText(/Hitachi Nuclear Energy/)).toBeInTheDocument();expect(screen.queryByText('Portfolio Website')).not.toBeInTheDocument()});it('renders the detailed testing stack',()=>{renderWithStore(<LocalizedOptionContent section="stack"/>);expect(screen.getByText('Cypress · Component & E2E Testing')).toBeInTheDocument()});it('renders latest resume link',()=>{renderWithStore(<LocalizedOptionContent section="resume"/>);expect(screen.getByRole('link',{name:/Download PDF/})).toHaveAttribute('href','/Nikhilsingh_Dhandoriya_Resume.pdf')})})
