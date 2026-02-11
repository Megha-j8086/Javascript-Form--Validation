let form=document.getElementById("studentForm");
form.addEventListener("submit",function(e){
    e.preventDefault();
    let isvalid=true;
    let name=document.getElementById("name").value;
    let age=document.getElementById("age").value;
    let email=document.getElementById("email").value;
    let mark1=document.getElementById("mark1").value;
    let mark2=document.getElementById("mark2").value;
    let mark3=document.getElementById("mark3").value;
    let password=document.getElementById("password").value;
    let confirmpass=document.getElementById("confirmPassword").value;


    let nameError=document.getElementById("nameError");
    let ageError=document.getElementById("ageError");
    let emailError=document.getElementById("emailError");
    let mark1Error=document.getElementById("mark1Error");
    let mark2Error=document.getElementById("mark2Error");
    let mark3Error=document.getElementById("mark3Error");
    let passError=document.getElementById("passwordError");
    let confirmError=document.getElementById("confirmError");
    let successMsg=document.getElementById("successMsg");
  
    
    nameError.innerHTML="";
    ageError.innerText="";
    emailError.innerText="";
    mark1Error.innerText="";
    mark2Error.innerText="";
    mark3Error.innerText="";
    passError.innerText="";
    confirmError.innerText="";

    if(name===""){
        nameError.innerText="student name not be empty";
        isvalid=false;
    }
    else if(name.length<3){
        nameError.innerText="name must have atleast 3 character";
        isvalid=false;
    }
    else{
        for(let i=0;i<name.length;i++){
            let ch=name[i];
            if(!((ch>='A' && ch<='Z' )||(ch>='a' && ch<='z'))){
                nameError.innerText="name must contain only alphabets";
                isvalid=false;
                break;
            }
        }
    }


  if(age===""){
    ageError.innerText="age not be empty";
    isvalid=false;
  }
  else if(age<18 || age>35){
    ageError.innerText="age must be between 18 and 35";
    isvalid=false;
  }else{
    if(isNaN(age)){
      ageError.innerText="age must be a number";
      isvalid=false;
    }
  }




  if(email===""){
    emailError.innerText="email not be empty";
    isvalid=false;

  }else if(!email.includes('@') && !email.includes("."))
    {
    emailError.innerText="invalid email! must contain @ and . ";
    isvalid=false;
  }
  else{
    if(email.includes(" ")){
      emailError.innerText="not contain whitespaces";
      isvalid=false;
    }
  }


  if(isNaN(mark1)){
      mark1Error.innerText="marks must be a number";
      isvalid=false;
      }else if(mark1<0 || mark1>100){
        mark1Error.innerText="mark must be between 0 and 100";
        isvalid=false;
      }
   if(isNaN(mark2)){
      mark2Error.innerText="marks must be a number";
      isvalid=false;
      }
      else if(mark2<0 || mark2>100){
        mark2Error.innerText="mark must be between 0 and 100";
        isvalid=false;
      }
     if(isNaN(mark3)){
      mark3Error.innerText="marks must be a number";
      isvalid=false;
      }
      else if(mark3<0 || mark3>100){
        mark3Error.innerText="mark must be between 0 and 100";
        isvalid=false;
      }



     if(password===""){
      passError.innerText="password must not be empty";
      isvalid=false;
     }else if(password.length<6){
      passError.innerText="password contain minimum 6 characters";
      isvalid=false;
     }
     
     if(confirmpass==""){
      confirmError.innerText="confirm your password";
      isvalid=false;
     }else if(password!==confirmpass){
      confirmError.innerText="password donot match";
      isvalid=false;
     }



     
     if(isvalid){
         let total=Number(mark1)+Number(mark2)+Number(mark3);
         let result;
         let percentage=(total/300)*100;
         if(mark1>=40 && mark2>=40 &&mark3>=40){
              result="pass";
         }
         else{
          result="fail";
         }
         let grade="fail";
         if(percentage>=75){
          grade="A";
         }else if(percentage>=60){
          grade="B";
         }else if(percentage>=40){
          grade="C";

         }
         let eligibility;
         if(age>=18  && age<=30){
          eligibility="Eligibile";
         }else{
          eligibility="Not eligibile";
         }

      successMsg.innerHTML="Successfully registered";
      document.getElementById("dName").innerText = name;
      document.getElementById("dAge").innerText = age;
      document.getElementById("dEmail").innerText = email;
      document.getElementById("dTotal").innerText = total;
      document.getElementById("dPercentage").innerText =percentage;
          
      document.getElementById("dResult").innerText = result;
      document.getElementById("dGrade").innerText = grade;
      document.getElementById("dEligibility").innerText = eligibility;
     }
})