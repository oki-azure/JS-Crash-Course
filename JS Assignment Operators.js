/*********************************************************************
The &&= Operator
The Logical AND assignment operator is used between two values.
If the first value is true, the second value is assigned.
*********************************************************************/

{
    let x = true;
    let y = x &&= 10; // y is 10 because x is true
}

{
    let x = false;
    let y = x &&= 10; // y is false because x is false
}

{
    let x = 1;
    let y = x &&= 10; // y is 10 because x is truthy
}

{
    let x = 0;
    let y = x &&= 10; // y is 0 because x is falsy
}

{
    let x = undefined;
    let y = x &&= 10; // y is undefined because x is falsy
}

{
    let x = null;
    let y = x &&= 10; // y is null because x is falsy
}


/**************************************************************  
The ||= Operator
The Logical OR assignment operator is used between two values.
If the first value is false, the second value is assigned.
**************************************************************/

{
    let x = false;
    let y = x ||= 10; // y is 10 because x is false
}

{
    let x = true;
    let y = x ||= 10; // y is true because x is true
}

{
    let x = null;
    let y = x ||= 10; // y is 10 because x is falsy
}

{
    let x = undefined;
    let y = x ||= 10; // y is 10 because x is falsy
}


/**************************************************************************  
The ??= Operator
The Nullish coalescing assignment operator is used between two values.
If the first value is undefined or null, the second value is assigned.
**************************************************************************/

{
    let x;
    x ??= 10; // x is 10 because x is undefined
}

{
    let x = 0;
    x ??= 10; // x is 0 because x is not null or undefined
}

{
    let x = null;
    x ??= 10; // x is 10 because x is null
}

{
    let x = undefined;
    x ??= 10; // x is 10 because x is undefined
}

{
    let x = 10;
    let y = 5;
    x ??= y; // x is 10 because x is not null or undefined
}


/***********************************************************  
The Spread (...) Operator
The ... operator splits iterables into individual elements.
***********************************************************/

{
    let text = "12345";
    let min = Math.min(...text); // just passes the entire iterable
    let max = Math.max(...text);
}