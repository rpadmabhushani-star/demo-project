import { useState } from "react"
import "./App.css"

function Panel ({panel,packages,InventoryItems,setPackages,setPanel}){
const[open,setOpen]=useState(false)  
const[positions,setPositions]=useState(panel?.positions||[])
const handleApplicationChange = (panelId, positionId, application) => {
  setPanel((prevPanel) =>
    prevPanel.map((pkg) => ({
      ...pkg,
      panels: pkg.panels.map((p) =>
        p.id === panelId
          ? {
              ...p,
              positions: p.positions.map((pos) =>
                pos.id === positionId
                  ? {
                      ...pos,
                      application,
                    }
                  : pos
              ),
            }
          : p
      ),
    }))
  );

  setPositions(
    positions.map((pos) =>
      pos.id === positionId
        ? {
            ...pos,
            application,
          }
        : pos
    )
  );
};
const handleConfiguredChange = (
  positionId,
  packageId
) => {
  setPackages((prevPackage)=>
      prevPackage.map((pkg) => {
      if (pkg.package_id !== packageId) {
        return pkg;
      }

      return {
        ...pkg,
        panels: pkg.panels.map((p) => {
          if (p.number !== panel.number) {
            return p;
          }

          return {
            ...p,
            positions: p.positions.map((pos) =>
              pos.id === positionId
                ? {
                    ...pos,
                    configured: !pos.configured,
                  }
                : pos
            ),
          };
        }),
      };
    })
  );
};
  return(

    <div  className="panelData" >
      <button onClick={()=> setOpen(!open)}
        >
        Panel{Panel.number}
      </button>

      {open&&(
        <div className ="table-container">
        <table border="2" className="panel-table">
          <thead>
            <tr>
              <th className="sticky-1" >Valve</th>
              <th className="sticky-2">Inventory Items</th>
              <th className="sticky-3">Application</th>
              <th className="sticky-4">GPM</th>
              <th className="sticky-5">Dilution</th>

              {packages?.map((pkg) => (
                  <th key={pkg.package_id}>
                    {pkg.name}
                    
                  </th>
                ))}

              <th>ML/Car</th>
              <th>CPC</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {positions.map((pos)=>(
              <tr key={pos.id}>
                <td className="sticky-1">{pos.valve}</td>

                <td className="sticky-2">
                  <select>
                    {InventoryItems.map((item)=>(
                      <option key={item} >{item}</option>
                    ))}
                  </select>
                </td>

                <td className="sticky-3">
                  <input
                  type="text"
                  value={pos.application ||""}
                  onChange={(e)=>
                    handleApplicationChange(
                      panel.id,
                      pos.id,
                      e.target.value)
                  }/>
                </td>
                
                <td className="sticky-4">{pos.gpm}</td>
                <td className="sticky-5">{pos.dilution_ratio}</td>
                
                {packages.map((pkg) => {
                    const packagePosition =
                      pkg.panels
                        .find(
                          (p) =>
                            p.number === panel.number
                        )
                        ?.positions.find(
                          (p) => p.id === pos.id
                        )

                    return (
                      <td key={pkg.package_id}>
                        <input
                          type="checkbox"
                          checked={
                            packagePosition?.configured ||false}
                          onChange={() =>
                            handleConfiguredChange(pos.id, pkg.package_id)
                          }  
                        
                        />
                      </td>
                    )
                  })}

                <td>{pos.ml_per_car}</td>
                <td>{pos.cpc}</td>
                <td>{pos.action}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}

      </div>
  )
}
export default Panel