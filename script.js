let i;
const affichage=document.querySelector(".affich");
function affiche( i)
{
if(affichage.value=="")
{
    affichage.value=i;

}else
{
    affichage.value=affichage.value+i;
}
}
function calcule()
{
    try
    {
        let result=eval(affichage.value)
        
      affichage.value= result;

    }
    catch(erreur)
    {
        
        affichage.value="error";
    }
    
    
}


