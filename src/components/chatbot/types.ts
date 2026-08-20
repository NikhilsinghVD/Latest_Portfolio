export type ChatRole='assistant'|'user'
export type ChatMessage={id:number;role:ChatRole;text:string}
export type ChatIntent='greeting'|'skills'|'react'|'typescript'|'experience'|'totalExperience'|'currentRole'|'globalLogic'|'projects'|'performance'|'testing'|'accessibility'|'leadership'|'availability'|'location'|'contact'|'education'|'languages'|'resume'|'ai'|'fallback'
export type KnowledgeCategory='profile'|'skills'|'experience'|'projects'|'education'|'availability'|'contact'
export type KnowledgeChunk={id:string;category:KnowledgeCategory;title:string;content:string;keywords:string[];intents:ChatIntent[];priority?:number}
export type IntentDefinition={id:ChatIntent;keywords:string[];phrases:string[];categories:KnowledgeCategory[];followUps:string[]}
export type EngineContext={previousIntent?:ChatIntent;previousChunkIds?:string[]}
export type EngineResponse={answer:string;intent:ChatIntent;confidence:number;followUps:string[];evidence:string[]}
