import DishCard from "./Dishcard";
// imports dishcard from the conponent dishcard


export default function Meny({retter}) {
// am making a function called Meny 
// with a parameter with curlies 
// insde with the objekt from data.js called retter

   // console.log(retter);
   //this was to test if the path worked as it should 
    
    

    return (
    <div className="meny">
    {/*gives the class name for the css as meny to style  */}

        <h1>Meny</h1>
        {retter.map((rett)=>(
        // i map through the retter objekt from data.js and makes use the 
        <DishCard key={rett.id} {...rett}/>
        // tar dishcard 
        ))}
    
    </div>
    )

}
// stor for bokstav kun conponent navn 
//og conponent file navn er det same som i functionen inni
// kan ikke bytt navn fra file til fil
