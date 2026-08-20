import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(()=>cleanup())

const storage=new Map<string,string>()
const localStorageMock={getItem:vi.fn((key:string)=>storage.get(key)??null),setItem:vi.fn((key:string,value:string)=>storage.set(key,String(value))),removeItem:vi.fn((key:string)=>storage.delete(key)),clear:vi.fn(()=>storage.clear()),key:vi.fn((index:number)=>[...storage.keys()][index]??null),get length(){return storage.size}}
Object.defineProperty(globalThis,'localStorage',{configurable:true,value:localStorageMock})
Object.defineProperty(window,'matchMedia',{writable:true,value:vi.fn().mockImplementation(query=>({matches:false,media:query,onchange:null,addListener:vi.fn(),removeListener:vi.fn(),addEventListener:vi.fn(),removeEventListener:vi.fn(),dispatchEvent:vi.fn()}))})
Object.defineProperty(window,'scrollTo',{writable:true,value:vi.fn()})
Element.prototype.scrollIntoView=vi.fn()
