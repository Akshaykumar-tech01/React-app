// Creating a heading element
const heading = React.createElement('h1', {id: "heading"}, 'Hello World from React!');

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(heading);


// ------------ nested div ---------
const parent = React.createElement('div', {id: 'parent'}, React.createElement('div',{id: "child"}, React.createElement('h1', {}, "I am Akshay kumar")));

const nested = ReactDOM.createRoot(document.getElementById('nested'));

nested.render(parent);

// passing two or more Heading element in a nested div
const parent1 = React.createElement('div',{id: 'parent1'}, React.createElement('div',{id: "child1"}, [React.createElement('h1',{}, "I am h1 tag"), React.createElement('h2',{}, "I am h2 tag")]));

const nested1 = ReactDOM.createRoot(document.getElementById('nested1'));

nested1.render(parent1);