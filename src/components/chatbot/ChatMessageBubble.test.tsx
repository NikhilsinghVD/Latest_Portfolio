import {render,screen} from '@testing-library/react'
import {describe,expect,it} from 'vitest'
import {ChatMessageBubble} from './ChatMessageBubble'
describe('ChatMessageBubble',()=>{it('renders assistant message with avatar',()=>{const {container}=render(<ChatMessageBubble message={{id:1,role:'assistant',text:'Verified answer'}}/>);expect(screen.getByText('Verified answer')).toBeInTheDocument();expect(container.querySelector('.message-avatar')).toBeInTheDocument()});it('does not show avatar for user',()=>{const {container}=render(<ChatMessageBubble message={{id:1,role:'user',text:'Question'}}/>);expect(container.querySelector('.message-avatar')).not.toBeInTheDocument()})})
