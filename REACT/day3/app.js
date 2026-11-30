// import React from "react";
// import ReactDOM from "react-dom/client"

// // const element = React.createElement("h1",{id:"first", className:"Rahul", style:{backgroundColor:"blue", fontSize:"30px", color:"pink"}},"Hello Coder Army");
// // const element2 = React.createElement("h2",{id:"second", className:"Rahul", style:{backgroundColor:"black", fontSize:"30px", color:"pink"}},"Maja aaya muje");
// // console.log(element);
// //                   React                        Render
// // React.createElement() => react element(JSObject) => HTML Element

// // React.createElement('h1',{},"Hello Coder Army");
// // const newElement = <h1>Hello Coder Army</h1>
// //     babel:                   React                      Render
// // JSX => React.createElement() => react element(JSObject) => HTML Element

// // JSX: JS ke expression
// const names = "Rohit";
// const names2 = "Rahul";
// const obj = {
//     age:23,
//     salary:60
// }

// const obj2 = {
//     backgroundColor:"black",
//     color:"pink",
//     fontSize:"30px"
// }

// // React ELement
// const newElement = (
//     <>
//          <h1 id="first" className="second" >Hello Coder Army {names}</h1>
//          <h2 style={{backgroundColor:"black",color:"white"}}>Maja aaya muje {obj.age}</h2>
//     </>
//     return <h2>Mera sab achaa hai</h2>
// }


// const newElement2 = greet();
// const newElement3 = meet();

// const newElement4 = <>{greet()} {meet()}</>

// const Reactroot = ReactDOM.createRoot(document.getElementById('root'));

// Reactroot.render(newElement4);

// // JSX: Javascript XML: HTML code direct js ke andar likh sakte ho






// // version: 19.0.0

// // function sum(a,b,c){
// //     return a+b+c;
// // }

// // function subtract(a,b){
// //     return a-b;
// // }

// // sum(2,3,0);




const element =React.createElement("h1",{id:"first", className:"Rahul", style:{backgroundColor:"blue", fontSize:"30px", color:"pink"}},"Hello Coder Army");
const element2 = React.createElement("h2",{id:"second", className:"Rahul", style:{backgroundColor:"black", fontSize:"30px", color:"pink"}},"Maja aaya muje");

const element3 = React.createElement("h3",{id:"third", className:"Rahul", style:{backgroundColor:"green", fontSize:"30px", color:"white"}},"Maja aaya muje");
const element4 = React.createElement("h4",{id:"fourth", className:"Rahul", style:{backgroundColor:"yellow", fontSize:"30px", color:"black"}},"Maja aaya muje");
const div1 = React.createElement("div", {id:"first", className:"Rahul"}, [element, element2]);

const reactroot = ReactDOM.createRoot(document.getElementById('root'));
reactroot.render(element);
reactroot.render(element2);

reactroot.render(div1);

//ye react ka part nahi isko jsx bolte hai
//jsx bolta hai jaha bhi hamne js mein html ka code likha hai
// jsx hud hein usko convert kar dega
<div>
    <div>
        <h1>Hello Coder Army</h1>
        <h2>Maja aaya muje</h2>
        <h3>Maja aaya muje</h3>
        <h4>Maja aaya muje</h4>
    </div>
</div>