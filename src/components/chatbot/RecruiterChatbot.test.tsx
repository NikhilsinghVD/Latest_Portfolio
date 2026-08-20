import {screen,waitFor} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import {beforeEach,describe,expect,it,vi} from 'vitest'
import {renderWithStore} from '../../test/renderWithStore'
import {RecruiterChatbot} from './RecruiterChatbot'
import {askPortfolioAgent} from './api'
vi.mock('./api',()=>({askPortfolioAgent:vi.fn()}))
describe('RecruiterChatbot',()=>{beforeEach(()=>vi.mocked(askPortfolioAgent).mockResolvedValue({answer:'Yes, he uses Cursor AI for coding and debugging.',evidence:['ai']}));it('opens and sends questions to the agent API',async()=>{renderWithStore(<RecruiterChatbot/>);await userEvent.click(screen.getByRole('button',{name:'Open recruiter chatbot'}));const input=screen.getByRole('textbox');await userEvent.type(input,'Does he know Cursor AI?');await userEvent.click(screen.getByRole('button',{name:'Ask about my experience…'}));await waitFor(()=>expect(screen.getByText(/Yes, he uses Cursor AI/)).toBeInTheDocument());expect(askPortfolioAgent).toHaveBeenCalledWith('Does he know Cursor AI?',expect.any(Array))})})
