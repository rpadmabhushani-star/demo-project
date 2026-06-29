function PackageCards({packages}){
    return(
        <div 
        style={{ 
            display:"flex",
            gap:"5px",
            padding:"10px",
            overflow:"auto"// to add scroller 
        }}>
            {packages.map((pkg) => (
                <div key={pkg.package_id}
                style={{
                    border:"1px solid black",
                    backgroundColor:"gray",
                    padding:"10px",
                    // minWidth:"10px"
                }}>
                    <h2>{pkg.name}</h2>
                    <h2>${pkg.cpc}</h2>
                </div>
            ))}

        </div>
    )
}
export default PackageCards