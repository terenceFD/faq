const showBtn= document.querySelectorAll('.show')
const closeBtn =document.querySelectorAll('.close')
const downBtn = document.querySelectorAll('.down')

console.log(showBtn,closeBtn,downBtn)

downBtn.forEach((down,idx)=>{
    down.addEventListener('click',()=>{
        showBtn[idx].classList.toggle('hide')
        closeBtn[idx].classList.toggle('hidden')
        downBtn[idx].classList.toggle('hidden')
    })
})

closeBtn.forEach((close,idx)=>{
    close.addEventListener('click',()=>{
        showBtn[idx].classList.toggle('hide')
        downBtn[idx].classList.toggle('hidden')
         closeBtn[idx].classList.toggle('hidden')
    })
})

/**
 * ! auto text typing
 */
const textEl=document.querySelector('.text');
let text = 'an easy accountants example'
let idx=1;

function autoType(){
textEl.textContent=text.slice(0,idx)
idx++
if(idx>text.length){
    idx=1
}
setTimeout(autoType,300)
}

 autoType()