let age=parseInt(prompt("Enter the Value of Age: "));

if(age>=18 && age<=34){
    alert("You are Eligible");
}

else if(age>=35 && age<=44){
    alert("Update Aadhar card");
}

else if(age>=45 && age<=59){
    alert("Update phone Number");
}

else if(age>=60 && age<=79){
    alert("update aadhar card");
}

else if(age>=80 && age<=100){
    alert("Visit taluk office")
}

else if(age>100){
    alert("Invalid Age");
}

else{
    alert("Not Eligible");
}
