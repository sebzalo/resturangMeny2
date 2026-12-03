export default function DishCard({tittel, pris, ingredienser, kategori}) {
  //exports a function called dishcard and sets its parameter as the piers from the retter objekt in data.js
  // in {}curlies


return (
// i make the Dishcard with adding the diffrant piers from the objekt in data.js 
//and seys what tag it will have and wraps it in a div
    <div>
      <h3>{tittel}</h3>
      <h3>{pris}</h3>
      <p>{ingredienser}</p>
      <p>{kategori}</p>
    </div>
    
)

}