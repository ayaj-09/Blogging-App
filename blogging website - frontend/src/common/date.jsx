
let months = ['Jan','Fed','Mar','Apr','May','Jun','jul','Aug','Sep','Oct','Nov','Dec']
let days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']

export const getDay = (timestamp)=>{
  let date = new Date(timestamp)

  return `${date.getDate()} ${months[date.getMonth()]}`
}

export const getFullDay = (timestamp) =>{
  let date = new Date(timestamp)

  return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`
}