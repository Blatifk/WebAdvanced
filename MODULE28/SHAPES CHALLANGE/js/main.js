var button1 = document.getElementById('btn-circle');
var button2 = document.getElementById('btn-square');
var button3 = document.getElementById('btn-triangle');

var circle = document.getElementById('circle');
var square = document.getElementById('square');
var triangle = document.getElementById('triangle');

button1.onclick = function() {
    circle.classList.add('circle');
};

button2.onclick = function() {
    square.classList.add('square');
};

button3.onclick = function() {
    triangle.classList.add('triangle');
};
