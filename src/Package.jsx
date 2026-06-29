import {panels,InventoryItem}from "./Data"
import Panel from "./Panel"
import "./App"

function Package ({packageData,setPackageData}){
  
  return(
    <div >
            {panels.map((panel)=>(
                <Panel
                key={panel.id}
                panel={panel}
                InventoryItems={InventoryItem}
                packages={packageData}
                setPackages={setPackageData}
                />
            ))}
         
    </div>
)
}
export default Package