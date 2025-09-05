let input = document.getElementById('inp')
let icon = document.getElementById('icon');
icon.style.display = 'none';
input.addEventListener('click', function (){
    if (input.value !== "") {
        icon.style.display = "block";
    }
    else{
        icon.style.display = "none";
    }
    icon.style.display = 'block';
})

let flag = false
icon.addEventListener('click', function () {
    if (input.type === 'password') {
        input.type = 'text'
    }
    else{
        input.type = 'password'
    }
    
})