import {screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {FolderGit2} from 'lucide-react'
import {describe,expect,it} from 'vitest'
import {renderWithStore} from '../test/renderWithStore'
import {PortfolioDialog} from './PortfolioDialog'
const section={id:'projects' as const,title:'Projects',teaser:'Work',icon:FolderGit2,color:'#fff',content:<p>Project content</p>}
describe('PortfolioDialog',()=>{it('renders accessible dialog and closes from button',async()=>{const {store}=renderWithStore(<PortfolioDialog section={section}/>);expect(screen.getByRole('dialog',{name:'Projects'})).toBeInTheDocument();await userEvent.click(screen.getByRole('button',{name:'Close dialog'}));expect(store.getState().portfolio.activeSection).toBeNull()});it('closes on Escape',async()=>{const {store}=renderWithStore(<PortfolioDialog section={section}/>,{portfolio:{activeSection:'projects',cardOrder:['about','experience','projects','education','resume','github','contact','stack','achievements'],theme:'dark',language:'en'}});await userEvent.keyboard('{Escape}');expect(store.getState().portfolio.activeSection).toBeNull()})})
