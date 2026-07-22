import { useState } from 'react'
import './App.css'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import Flex from './flex'
// import Img1 from './img1'
// import Flex9 from './Flex9'
// import Grid9 from './Grid9'
// import Focus9 from './Focus9'
// import Group10 from './Component/Group10'
// import Responsive11 from './Responsive11'
// import Gallery from './Gallery11'
// import Gallery11 from './Gallery11'
// import Motion12 from './Motion12'
// import Apple from './Apple'

//import Iphoneindia from './Iphoneindia'
// import Usestate14 from './HookB14/Usestate14'
import Prorsexample13 from './Propsexample13'
// import Useeffect14 from './HookB14/Useeffect14'
// import Aone from './HookB14/Aone'
// import { createContext } from 'react'
//import Iphoneindia from './Iphoneindia'
//import Netflix from './Netflix'
// const data=createContext()
// import Childprops13 from './Childprops13'
{/* <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" integrity="sha512-2SwdPD6INVrV/lHTZbO2nodKhrnDdJK9/kg2XD1r9uGqPo1cUbujc+IYdlYdEErWNu69gVcYgdxlmVmzTWnetw==" crossorigin="anonymous" referrerpolicy="no-referrer" /> */}
function App() {

  // const name="ram"
  // const city="jaipur"
// let obj1={
//   name1:"ram",
//   age:"20",
//   city:"jaipur"
// }
// let obj2={
//   name1:"shyam",
//   age:"25",
//   city:"delhi"
// }
// let obj3={
//   name1:"mohan",
//   age:"30",
//   city:"goa"
// }
// let obj4={
//   name1:"sohan",
//   age:"35",
//   city:"mumbai"
// }
// let obj5={
//   name1:"rohan",
//   age:"40",
//   city:"pune"
// }
// let obj6={
//   name1:"manish",
//   age:"45",
//   city:"bangalore"
// }

  return (
    
    <>
    <Prorsexample13/>
    {/* <data.Provider value={{ name, city }}>
      <Aone/>
    </data.Provider> */}
   {/* <Img1/>
    <Flex/>  */}
    {/* <Flex9/> */}
    {/* <Grid9/> */}
    {/* <Focus9/> */}
    {/* <Group10/> */}
    {/* <Responsive11/> */}
    {/* <Gallery11/> */}
    {/* <Motion12/> */}
    {/* <Apple/> */}
    {/* <div className='flex'>
    <Childprops13 Name={obj1} />
        <Childprops13 Name={obj2} />
        <Childprops13 Name={obj3} />
       </div>
      <div className='flex'>
        <Childprops13 Name={obj4} />
        <Childprops13 Name={obj5} />
        <Childprops13 Name={obj6} />
        </div> */}
      {/* <p className="text-2xl font-bold text-blue-500 bg-amber-300"> Demo website</p>
    <p className="text-lg text-red-700 bg-blue-500">This is a demo website built with React and Tailwind CSS.</p>
    <div className="text-center bg-cyan-300 text-orange-500">My name is Mahenddra</div>
    <div className="bg-green-700 h-40 w-50"></div>
    <div className="text-center margin-auto bg-purple-500 h-40 w-50 hover:bg-purple-900">Demo</div>
    <div className="bg-red-500 h-50 w-50 float-right"></div>
    <div className="bg-yellow-500 size-25 rounded-full animate-bounce"></div> */}
    {/* <img className="animate-spin rounded-full" src="data:image/jpeg;base64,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9IoVgWINv6TzwgVTWFHKxZrjKNyQCdPXSUPsjP8AeUTcnUrfW/W0C6xBFwL8vrrrPVbDXp3Q3139ehnnwFcWcMh9VOh99rfSZx2A7uq2Lp4lamlJ6P3VU5hlrhlamVuPMtgwa3I9YGv8M1VTlamxHLKCf/sn+Ddl2xjhKOGrs3OwCqPVixsomz+x/c8aTLUx2JNS2vg02bJ/rdrMw9AF9zNqYPB06K5KVNUXeygAX9hAg+BdlaVOhhBXppVr4amqpUYBylhsjFQSBsCRyB3mRxEqEREBERAREQEREBERAREQEREBERAREQE8lBe9hcbHpPUQMU4x3dcOxVRqtXDnxGOZmSpVS7cyQjAX9bSPxXdLw5wBlqqRswqEsPXMwJvM7iSFYdwDu3weFrrXDVarpfJ4ppnISLXGVFJNiR5id+stML3RcKRsxou1iSA1V7LrewCkae95nkSwqOwPAsNR/wClh6SHqqKD9bXkjEQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQP/9k="/> */}
    </>
  )
}

export default App
