import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
export type SectionId = 'about'|'experience'|'projects'|'education'|'resume'|'github'|'contact'|'stack'|'achievements'
export type Theme = 'dark'|'light'
export type LanguageCode = 'en'|'fr'|'de'|'ja'|'ru'|'pt-BR'|'es'|'hi'|'it'|'ko'
interface PortfolioState { activeSection: SectionId | null; cardOrder: SectionId[]; theme:Theme; language:LanguageCode }
const initialState: PortfolioState = {
  activeSection: null,
  cardOrder: ['about','experience','projects','education','resume','github','contact','stack','achievements'],
  theme: (localStorage.getItem('portfolio-theme') as Theme) || 'dark',
  language: (localStorage.getItem('portfolio-language') as LanguageCode) || 'en',
}
const portfolioSlice = createSlice({ name:'portfolio', initialState, reducers: {
  openSection:(state, action:PayloadAction<SectionId>) => { state.activeSection=action.payload },
  closeSection:(state) => { state.activeSection=null },
  swapCards:(state, action:PayloadAction<{source:SectionId;target:SectionId}>) => {
    const sourceIndex=state.cardOrder.indexOf(action.payload.source)
    const targetIndex=state.cardOrder.indexOf(action.payload.target)
    if(sourceIndex<0 || targetIndex<0 || sourceIndex===targetIndex)return
    ;[state.cardOrder[sourceIndex],state.cardOrder[targetIndex]]=[state.cardOrder[targetIndex],state.cardOrder[sourceIndex]]
  },
  setTheme:(state,action:PayloadAction<Theme>)=>{state.theme=action.payload},
  setLanguage:(state,action:PayloadAction<LanguageCode>)=>{state.language=action.payload},
}})
export const { openSection, closeSection, swapCards, setTheme, setLanguage } = portfolioSlice.actions
export default portfolioSlice.reducer
