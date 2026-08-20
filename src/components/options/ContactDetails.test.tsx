import {screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {beforeEach,describe,expect,it,vi} from 'vitest'
import {renderWithStore} from '../../test/renderWithStore'
import {ContactDetails} from './ContactDetails'
describe('ContactDetails',()=>{beforeEach(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:vi.fn().mockResolvedValue(undefined)}}));it('renders resume contact information',()=>{renderWithStore(<ContactDetails/>);expect(screen.getByRole('link',{name:/nikhilsinghdhandoriya@gmail.com/})).toHaveAttribute('href','mailto:nikhilsinghdhandoriya@gmail.com');expect(screen.getByRole('link',{name:/7020156227/})).toHaveAttribute('href','tel:+917020156227')});it('copies contact details',async()=>{renderWithStore(<ContactDetails/>);await userEvent.click(screen.getAllByRole('button')[0]);expect(navigator.clipboard.writeText).toHaveBeenCalledWith('nikhilsinghdhandoriya@gmail.com')})})
