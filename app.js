function assign_text(element,text){
    let elementHTML = document.querySelector(element);
    elementHTML.innerHTML = text;
}

let scr_num = gen_scr_num();
function gen_scr_num() {
    return Math.floor(Math.random()*10+1);
}

function clear_input(){
    let input = document.querySelector('#num_usr');
    input.value = '';
}

function verify_usr_trial() {
    let usr_num = parseInt(document.getElementById('num_usr').value);
    console.log(scr_num);
    if (usr_num === scr_num){
        assign_text('p','Acertaste el número secreto!');
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else {
        if (usr_num > scr_num){
            assign_text('p','Incorrecto, el número secreto es menor');
        }else {
            assign_text('p','Incorrecto, el número secreto es mayor');
        }
        clear_input();
    }
    return;
    
}

function starting_conds(){
    clear_input();
    assign_text('h1','Número Secreto');
    assign_text('p','Ingrese un número del 1 al 10');
    scr_num = gen_scr_num();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

starting_conds();