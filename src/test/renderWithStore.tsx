import {configureStore} from '@reduxjs/toolkit'
import {render} from '@testing-library/react'
import type {ReactElement} from 'react'
import {Provider} from 'react-redux'
import portfolioReducer from '../features/portfolio/portfolioSlice'

export function renderWithStore(ui:ReactElement,preloadedState?:{portfolio:ReturnType<typeof portfolioReducer>}){
  const testStore=configureStore({reducer:{portfolio:portfolioReducer},preloadedState})
  return{...render(<Provider store={testStore}>{ui}</Provider>),store:testStore}
}
