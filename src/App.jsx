import { useState } from 'react'
import './App.css'

function App() {
  const [pass,setPass] = useState([])
  const char = ["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"]
  const num = ["0","1","2","3","4","5","6","7","8","9","0"]
  const sym = ["!","@","#","$","^","&","*","/"]
function generate(length,count){
  let numArr = [0,2]
  let anoArr = [1,2]
  setPass([])
  const checknum = document.getElementById("checknum").checked
  const checkchar = document.getElementById("checkchar").checked
  const checksym = document.getElementById("checksym").checked
  console.log(checknum)
  for (let j = 0; j < count; j++){
let pass = ""
  for (let index = 0; index < length; index++) {
        let randomArray = Math.floor(Math.random()*3)
    if(checknum === false){
        randomArray = Math.floor(Math.random()*2)
    }
    if(checkchar === false){
      let ran = Math.floor(Math.random()*2)
      randomArray = numArr[ran]
    }
    if(checksym === false){
      let ran = Math.floor(Math.random()*2)
      randomArray = anoArr[ran]

    }
    //sym = 0 char = 1 num = 2
    if(checksym === false && checkchar === false){
      randomArray = 2
    }
    if(checksym === false && checknum === false){
      randomArray = 1
    }
    if(checkchar === false && checknum == false){
      randomArray = 0
    }
    if(randomArray === 1 && checkchar){
    let random = Math.floor(Math.random()*2)
      if(random === 0){
        random = Math.floor(Math.random()*char.length)
              pass+= char[random]
      }
      if(random === 1){
        random = Math.floor(Math.random()*char.length)
        pass += char[random].toUpperCase()
      }

    }else if(randomArray === 2 && checknum){
      const random = Math.floor(Math.random()*num.length)
      pass+= num[random]

    }else if(randomArray === 0 && checksym){
      const random = Math.floor(Math.random()*sym.length)
      pass+= sym[random]
    }
    
  }
  setPass(prev => [...prev, pass])
  }
  
}
console.log(pass)
const passRender = pass.map(
  data => <div className='generated tooltip'>
    <h1 key={data} id={data}>{data}</h1>
    <button onClick={()=>copy(data)} className='copy' id={data}>🗐</button>
    </div>
)

async function copy(data){
  const copyText = document.getElementById(data).innerHTML
  navigator.clipboard.writeText(copyText)
}
  return (
    <>
    <div className='container'>
<h1 className='pwg'>Random Password Generator</h1>
    <div>
    <label htmlFor="number">length of your password</label>
    <input type="number" name="number" id="number" min={9} max={15} placeholder='9' defaultValue={9} />

    </div>
    <div>
          <label htmlFor="count">Password Counts</label>
    <input type="number" name='count' id='count' min={1} max={15} placeholder='5' defaultValue={1} />

    </div>
    <div>
      <label htmlFor="checknum">Numbers Included?</label>
      <input type="checkbox" name="checknum" id="checknum"/>
    </div>
    <div>
      <label htmlFor="checkchar">Characters Included?</label>
      <input type="checkbox" name="checkchar" id="checkchar"/>
    </div>
    <div>
      <label htmlFor="checksym">Symbols Included?</label>
      <input type="checkbox" name="checksym" id="checksym"/>
    </div>
      <button type='button' onClick={()=>generate(document.getElementById("number").value, document.getElementById("count").value)}>
        Generate
      </button>
      <p>Your random passwords</p>
      <div className='setting'>
        {passRender}
        </div>
    </div>
    
    </>
  )
}

export default App
