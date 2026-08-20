const CAREER_START={year:2020,month:7}

export function calculateTotalExperience(now=new Date()){
  const totalMonths=(now.getFullYear()-CAREER_START.year)*12+(now.getMonth()-CAREER_START.month)
  const years=Math.floor(totalMonths/12);const months=totalMonths%12
  const duration=months?`${years} years and ${months} month${months===1?'':'s'}`:`${years} years`
  return `Nikhilsingh has approximately ${duration} of continuous professional experience, from August 2020 to the present. This includes Newgen Technomate, GlobalLogic, and his current Module Lead role at Happiest Minds Technologies.`
}
