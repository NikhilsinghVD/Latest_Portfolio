import {screen,waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {FolderGit2} from 'lucide-react'
import {describe,expect,it} from 'vitest'
import {renderWithStore} from '../test/renderWithStore'
import {OptionCard} from './OptionCard'
const section={id:'projects' as const,title:'Projects',teaser:'Work',icon:FolderGit2,color:'#18cad0',content:null}
describe('OptionCard',()=>{it('shows localized title and teaser',()=>{renderWithStore(<OptionCard section={section} index={2} canDrag={false} displayTitle="Projects" displayTeaser="Featured work"/>);expect(screen.getByRole('button',{name:/Projects\s*Featured work/})).toBeInTheDocument()});it('opens its portfolio section after interaction',async()=>{const {store}=renderWithStore(<OptionCard section={section} index={2} canDrag={false} displayTitle="Projects" displayTeaser="Featured work"/>);await userEvent.click(screen.getByRole('button'));await waitFor(()=>expect(store.getState().portfolio.activeSection).toBe('projects'))})})
