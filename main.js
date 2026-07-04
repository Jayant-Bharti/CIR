var mouseEvent="empty"
var lastx,lasty
canvas=document.getElementById("myCanvas")
ctx=canvas.getContext("2d")
color="blue"
width=1
canvas.addEventListener("mousedown",mymousedown)
function mymousedown(e){
    mouseEvent="mouseDown"
}
canvas.addEventListener("mousemove",mymousemove)
function mymousemove(e){
    carantx=e.clientX-canvas.offsetLeft
    caranty=e.clientY-canvas.offsetTop
    if(mouseEvent=="mouseDown"){
        ctx.beginPath()
        ctx.strokeStyle=color
        ctx.lineWidth=width
        ctx.moveTo(lastx,lasty)
        ctx.lineTo(carantx,caranty)
        ctx.stroke()
    }
    lastx=carantx
    lasty=caranty
}
canvas.addEventListener("mouseup",mymouseup)
function mymouseup(e){
    mouseEvent="mouseUP"
}
canvas.addEventListener("mouseleave",mymouseleave)
function mymouseleave(e){
    mouseEvent="mouseleave"
}