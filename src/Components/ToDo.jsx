import MyButton from "./MyButton";


 function ToDo(){
    return(
        <div className="bg-amber-200 text-center ">
            <h1 className="bg-blue-700 m-0  text-3xl text-amber-50 ">Mera Bharat Mahan Jay Hind Jay Bharat</h1>
            <img className="h-380 w-380" src="src/assets/bharat.webp"/> 

             <br />
            <MyButton
                    
                    backgroundColor={"bg-slate-700 "}
                    hoverColor={"hover:bg-slate-500 "}
                    text={"I Love My India "}
                  />
                  </div>
            
        
    
        
    )
}

export default ToDo; 
