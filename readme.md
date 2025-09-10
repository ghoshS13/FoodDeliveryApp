// const parent = React.createElement(
// "div",
// { id: "parent" },
// React.createElement("div", { id: "child" },
**Array of children**[
// React.createElement(
// "h1",
// { id: "heading1" },
// "Welcome to react nested tag1 in nmaste react"
// ),
// React.createElement(
// "h2",
// { id: "heading2" },
// "Welcome to react nested tag2"
// ),
// ])
// ); // React.createElement("tag name/type of tag",{attributes like Id,class,etc},child element/tag content)

\*\*<div id ="parent">

<div id ="child">
<h1>Welcome to react nested tag1 in nmaste react
</h1>
<h2>Welcome to react nested tag2</h2>
</div>
</div> **

//For multiple children under a single tag we need to pass array of children.

// console.log(parent);
// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(parent); //--> Passing a react Element(Object)
//React Element|
//-------------

// const jsxheading = <h1 id="heading">Namaste Ji from JSX</h1>;

// const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(jsxheading);

// //React Component--> Functional

// const HeadingMain = () => <h1> Main Heading</h1>;

// const HeadingComponent = () => {
// return (
// <div id="container">
// <HeadingMain />
// <h1>Namaste react functional Component</h1>
// </div>
// );
// };

// root.render(<HeadingComponent />);
// There are two types of routing in web apps--
//1 . Client side routing
// 2. Server side routing(reloads entire page)
