import { useCallback, useDeferredValue, useEffect, useRef, useState } from 'react'


function App() {
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(8)
  const [addNums, setAddNums] = useState(false)
  const [addSpecialChar, setAddSpecialChar] = useState(false)

  const passwordRef = useRef(null)

  const passwordGenerator = useCallback(()=> {
    let pass = ""
    let main = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(addNums) main += "1234567890"
    if(addSpecialChar) main += "!@#$%^&*(){}?/[]"

    for (let i = 1; i < length; i++) {
      let char = Math.floor(Math.random() * main.length + 1);
      pass += main.charAt(char)
    }

    setPassword(pass)

  }, [length, addNums, addSpecialChar, setPassword])

  const copyPassword = useCallback(() => {
    passwordRef.current?.select()
    passwordRef.current?.setSelectRange(0, 21)
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, addNums, addSpecialChar, passwordGenerator])
  return (
    <>
      <div className='align-center w-full max-w-md mx-auto bg-green-500 text-white items-center px-4 py-3 my-8 rounded-lg shadow-md text-center mt-44'>
        <h1 className='text-3xl text-center my-3 mb-4'>Password Generator</h1>
        <div className='w-full flex'>
          <input type="text" 
          className='w-full rounded px-2 py-1 text-black'
          placeholder='Password'
          value={password}
          ref={passwordRef}
          readOnly
          />
          <button className='outline-none bg-blue-500 text-white px-4 py-2 rounded-lg'
          onClick={copyPassword}
          >Copy</button>
        </div>
        <div className='flex text-sm gap-x-2 mt-5'>
        <div className='flex items-center gap-x-1'>
          <input type="range" 
          min={8}
          max={20}
          id='length'
          value={length}
          onChange={(e) => setLength(e.target.value)}
          />
          <label htmlFor="length">Length: {length}</label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          id='numberInput'
          onChange={() => setAddNums((prev) => !prev)}
          />
          <label htmlFor="numberInput">Numbers </label>
        </div>
        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          id='characterInput'
          onChange={() => setAddSpecialChar((prev) => !prev)}
          />
          <label htmlFor="characterInput">Characters </label>
        </div>
        </div>
      </div>
    </>
  )
}

export default App
