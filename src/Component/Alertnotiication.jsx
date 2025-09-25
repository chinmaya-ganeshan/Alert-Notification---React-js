// import React, { useState,useRef } from "react";
// import Draggable from "react-draggable";
// import "./Alertnotification.css"
// import alertMsg from "./img/alertimg.png";

// const Alertnotification = () =>{
//     const [innerDiv, setInnerDiv] = useState(null);
//     const nodeRef = useRef(null);
   
//     const toggleBtnPopUp = () => {
//         setInnerDiv(null)
//     };

//     const hoverOkBtnPopUp = () => {
//         const okBtn = document.getElementById("okbtnPopUp");
//         okBtn.style.backgroundColor = "whitesmoke"
//     }
//     const hoverLeaveOkBtnPopUp = () => {
//         const okBtn = document.getElementById("okbtnPopUp");
//         okBtn.style.backgroundColor = "white"
//     }
//     const hoverCancelBtnPopUp = () => {
//         const okBtn = document.getElementById("cancelbtnPopUp");
//         okBtn.style.backgroundColor = "whitesmoke"
//     }
//     const hoverLeaveCancelBtnPopUp = () => {
//         const okBtn = document.getElementById("cancelbtnPopUp");
//         okBtn.style.backgroundColor = "white"
//     }
    

//     const Popup = () => {
//         const Popupdiv = React.createElement(Draggable, {
//             handle: ".handle",
//             nodeRef: nodeRef
//           },
//         React.createElement("div", { id: "popUpDiv", ref: nodeRef },
//             React.createElement("div", { id: "popUpDivHeader", className: "handle",
//                 style: { cursor: "move" }},
//                 React.createElement("p", { id: "popUpHeaderPara"}, "Information Message")
//             ),
             
//             React.createElement("button", { id: "okbtnPopUp", onClick: toggleBtnPopUp, onMouseOver: hoverOkBtnPopUp, onMouseLeave: hoverLeaveOkBtnPopUp}, "Ok"),
//             React.createElement("button", { id: "cancelbtnPopUp", onClick: toggleBtnPopUp, onMouseOver: hoverCancelBtnPopUp, onMouseLeave: hoverLeaveCancelBtnPopUp  }, "Cancel"),
//             // React.createElement("img", { id: "popUpImg", src: alertMsg}, ),
//             // React.createElement("p", { id: "popUpMsg"}, "Please Enter Both UserId and Password!"),
//             React.createElement("label",{id:"labelDropdownMain"},"Select your date format using dropdown list"),
//             React.createElement("select",{id:"selectDropdownDate"},
//                 React.createElement("option","---Choose date format---"),
//                 React.createElement("option","DD/MM/YYYY"),
//                 React.createElement("option","YYYY-MM-DD"),
//                 React.createElement("option","DD-MON-YYYY"),
//                 React.createElement("option","DD.MM.YYYY"),
//                 React.createElement("option","DD-MM-YYYY"),
//             )

//         )
//     );
    
//         setInnerDiv(Popupdiv);
//     };


   

    
//     return(
//         <>
//         <div id = "backdivAN">
//                 <button onClick={Popup}>Click</button>
//                 {innerDiv}
//         </div>
      
//         </>
//     );

// }
// export default Alertnotification;










////








import React, { useState, useRef } from "react";
import Draggable from "react-draggable";
import "./Alertnotification.css";
import alertMsg from "./img/alertimg.png";

const Alertnotification = () => {
  const [innerDiv, setInnerDiv] = useState(null);
  const nodeRef = useRef(null);

  const toggleBtnPopUp = () => {
    setInnerDiv(null);
  };

  const hoverOkBtnPopUp = () => {
    const okBtn = document.getElementById("okbtnPopUp");
    okBtn.style.backgroundColor = "whitesmoke";
  };

  const hoverLeaveOkBtnPopUp = () => {
    const okBtn = document.getElementById("okbtnPopUp");
    okBtn.style.backgroundColor = "white";
  };

  const hoverCancelBtnPopUp = () => {
    const okBtn = document.getElementById("cancelbtnPopUp");
    okBtn.style.backgroundColor = "whitesmoke";
  };

  const hoverLeaveCancelBtnPopUp = () => {
    const okBtn = document.getElementById("cancelbtnPopUp");
    okBtn.style.backgroundColor = "white";
  };

  const handleChangeDropdown = () => {
    const ele = document.getElementById("selectDropdownDate");
    const ele2 = document.getElementById("inputDropdown");
    ele2.value = ele.value;
  }

  const Popup = () => {
    const Popupdiv = React.createElement(
      Draggable,
      {
        handle: ".handle",
        nodeRef: nodeRef,
      },
      React.createElement(
        "div",
        { id: "popUpDiv", ref: nodeRef },
        React.createElement(
          "div",
          {
            id: "popUpDivHeader",
            className: "handle",
            style: { cursor: "move" },
          },
          React.createElement("p", { id: "popUpHeaderPara" }, "Information Message")
        ),
          React.createElement("br"),
        React.createElement("button", {
          id: "okbtnPopUp",
          onClick: toggleBtnPopUp,
          onMouseOver: hoverOkBtnPopUp,
          onMouseLeave: hoverLeaveOkBtnPopUp,
        }, "Ok"),
        React.createElement("button", {
          id: "cancelbtnPopUp",
          onClick: toggleBtnPopUp,
          onMouseOver: hoverCancelBtnPopUp,
          onMouseLeave: hoverLeaveCancelBtnPopUp,
        }, "Cancel"),
        React.createElement("label", { id: "labelDropdownMain" }, "Select your date format using dropdown list"),
        React.createElement(
          "select",
          { id: "selectDropdownDate" ,onChange:handleChangeDropdown},
          React.createElement("option", null, "---Choose date format---"),
          React.createElement("option", null, "DD/MM/YYYY"),
          React.createElement("option", null, "YYYY-MM-DD"),
          React.createElement("option", null, "DD-MON-YYYY"),
          React.createElement("option", null, "DD.MM.YYYY"),
          React.createElement("option", null, "DD-MM-YYYY")
        ),
        React.createElement("br"),
          React.createElement("br"),
        React.createElement("label",{id:"labelInput"},"Your selected date format is:"),
        React.createElement("input",{type:"text",id:"inputDropdown"})
      )
    );

    setInnerDiv(Popupdiv);
  };

  return (
    <>
      <div id="backdivAN">
        <button onClick={Popup}>Click here to open pop up</button>
        {innerDiv}
      </div>
    </>
  );
};

export default Alertnotification;
