let heading = document.getElementById('main-heading');
let field = document.getElementById('field');

heading.addEventListener(
    'click', () => {
        console.log('Heading clicked!');
    }
);

field.addEventListener(
    'click', () => {
        console.log('Paragraph Clicked!');
    }
);