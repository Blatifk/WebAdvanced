var v_button = document.getElementByI('btn1');
var v_button = document.getElementByI('btn2');
var txt = document.getElementByI('txt1');

v_button.onclick = function()
{
    v_text.style.color = "red";
    v_text.style.backgroundColor = "red";
    v_text.style.textAlign = "red";
    v_text.style.fontSize = "100px";
    v_text.style.padding = "20px"
}

v_txt.onmouseover = function()
{
    v_text.style.cssText = "color: red; background-color: lightbluse; text-align: center; font-size: 100px; padding: 20px;"

}

v_button.onclick = function()
{
    v_text.setAttribute("class", "test");
}

v_button2.onclick = function()
{
    v_text.setAttribute("class", "test2");
}