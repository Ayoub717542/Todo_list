const prompt = require("prompt-sync")();
let tasks=[]


let descInput;
let editId;
let searchByTitle;
let deleteId;
let changeState;




function afficher_tasks (){
    tasks.forEach(task => {
        if(task.statut == false){
            console.log(task.description +" En attente")
        }else if (task.statut == true){
            console.log(task.description+" Terminée")
        }
        
    });
}


function ajouter_task(description)
{
   
   let newtask = {
    id : tasks.length +1,
    description : description,
    statut : false
    }
   tasks.push(newtask)
   return newtask;
}

function rechercher_tache(titre){
    let tach;
    tasks.forEach(task => {
        if (task.description == titre){
            tach = task ;
        }
    });
    return tach;
}


function  modifier_uneTache(id){
    
    let find_id = tasks.find((task) => task.id == id );
   find_id.description = prompt("write a new value : ") ;
}


function Supprimer_une_tache(id){
    let Supprimer_id =  tasks.find( (task) => task.id == id );
    let index = tasks.indexOf(Supprimer_id);
    tasks.splice(index,1);
}


function Changer_statut_tache(id){
tasks.forEach(task => {
   if(task.id == id){
    task.statut = true;
   }
});
};



function menu(){
    console.log('=== To-Do List ===')
    console.log('1. Afficher les tâches')
     console.log('2. Ajouter une tâche')
     console.log('3. Rechercher une tâche')
    console.log('4. Modifier une tâche')
     console.log('5. Supprimer une tâche')
     console.log('6. Marquer une tâche comme terminée')
     console.log('7. Afficher tâches terminées / en attente')
    console.log('0. Quitter')

    let choises = prompt('choose from the menu : ');
    return choises;
}

let m;

function toDo(){



do{
    m = menu();

    switch (m) {
        case ('1'):
          afficher_tasks();
            break;
            case ('2'):
                descInput = prompt('write ur task : ');
                ajouter_task(descInput)
                break;
                case ('3'):
                    searchByTitle = prompt('search for a task by desc : ')
                    console.log(rechercher_tache(searchByTitle))
                    break;
                    case ('4'):
                       editId = prompt("edit by id : ")
                      modifier_uneTache(editId) 
                        break;
                        case ('5'):
                            deleteId = prompt("delete by id : ")
                            Supprimer_une_tache(deleteId)
                         
                            break;
                            case ('6'):
                                changeState = prompt('change status to the task by id : ')
                                Changer_statut_tache(changeState)
                              
                                break;
                                case ('0'):
                                    console.log("fin !!")
                                    break;
    
        default:
            console.log('errore')
            break;
    }
}while(m != 0)
}
toDo()
