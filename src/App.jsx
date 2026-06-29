import { useState,  useEffect } from "react"
import  {packages as initialPackage, panels} from "./Data"
import Package from "./Package"
import PackageCards from "./PackageCards"
import Panel from "./Panel"
import "./App.css";
function App() {
  const[packageData,setPackageData]=useState(()=>{
    const savedData = localStorage.getItem("packageData")
    if (savedData){
      return JSON.parse(savedData)
    }
    return initialPackage
  })
  const[ panelData,setPanelData] =useState(() =>{
    const savedData =localStorage.getItem("panels")
    if(savedData) {
    return JSON.parse(savedData)
    }
  }) 

  useEffect(()=>{
    localStorage.setItem("packageData", JSON.stringify(packageData),"panelData",JSON.stringify(panelData))
  },
[packageData , panelData])

  return (
    <div>
       <PackageCards packages={packageData} />
      <Package
      packageData={packageData}
      setPackageData={setPackageData}
      panelData={panelData}
      setPanelData={setPanelData}/>
      {/* <Panel
      
      /> */}
</div>
  
  );
}
export default App

