export const synonymGroups=[
  ['experience','career','employment','background','history'],['skill','skills','expertise','technology','technologies','stack','tools'],
  ['project','projects','application','applications','app','apps','work'],['job','role','position'],['company','employer','organisation','organization'],
  ['fast','speed','performance','optimize','optimise','optimization'],['test','testing','quality','coverage'],['accessible','accessibility','wcag','a11y'],
  ['lead','leader','leadership','manage','management','mentor'],['available','availability','hire','hiring','opportunity'],
  ['location','based','where','city'],['contact','email','reach','linkedin'],['education','degree','university','college'],
  ['resume','cv'],['ai','artificial intelligence','llm','openai'],['frontend','front-end','ui'],['typescript','ts'],['javascript','js'],
  ['language','languages','speak','spoken'],
]

export const synonymMap=new Map<string,string[]>(synonymGroups.flatMap(group=>group.map(word=>[word,group] as const)))
