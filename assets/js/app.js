const cl = console.log;

const StdForm = document.getElementById('StdForm')
const stdContainer = document.getElementById('stdContainer')
const addstsbtn = document.getElementById('addstsbtn')
const updatestdbtn = document.getElementById('updatestdbtn')
const fnamecontrol = document.getElementById('fname')
const lnamecontrol = document.getElementById('lname')
const emailcontrol = document.getElementById('email')
const contactcontrol = document.getElementById('contact')

function snackbar(msg){
    Swal.fire({
    title : msg,
    icon : `success`,
    timer : 3000

})
}

//carate unid
const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

const stdArr = [
  {
    
    fname: "may",
    lname: "Doe",
    email: "May@gmail.com",
    contact: "9876543210",
    stdid: "a1b2c3d4-1a2b-4c5d-9e10-111213141516"
  },
  {
    fname: "Snehal",
    lname: "Patil",
    email: "snehal.patil@gmail.com",
    contact: "9123456780",
    stdid: "b2c3d4e5-2b3c-4d6e-8f11-212223242526"
  },
  {
    
    fname: "june",
    lname: "Doe",
    email: "june@gmail.com",
    contact: "9988776655",
    stdid: "c3d4e5f6-3c4d-4e7f-9a12-313233343536"
  },
  {
    
    fname: "rohit",
    lname: "sharma",
    email: "Rohit@gmail.com",
    contact: "9012345678",
    stdid: "d4e5f6a7-4d5e-4f8a-bc13-414243444546"
  }
];

//read

function createlists(arr){
    result = '';
    arr.forEach((ele,i)=>{
        result += ` <tr id="${ele.stdid}">
                                                <td>${i + 1}</td>
                                                <td>${ele.fname} ${ele.lname}</td>
                                                <td>${ele.email}</td>
                                                <td>${ele.contact}</td>
                                                <td class="text-center">
                                                     <i onclick=OnEdit(this)
                                                     class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                                 </td>
                                                <td class="text-center">
                                                   <i onclick=OnRemove(this)
                                                   class="fa-solid fa-trash fa-2x text-danger" role="button"></i>

                                                </td>
                                            </tr>`

    })
    let stdContainer = document.getElementById('stdContainer')
    stdContainer.innerHTML = result;
}
createlists(stdArr);

//add
function onstdsubmit(eve){
    eve.preventDefault()
    let std_obj = {
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdid : uuid()
    }

     stdArr.unshift(std_obj)
     StdForm.reset()

     let tr = document.createElement('tr')
     tr.id = std_obj.stdid;
     tr.innerHTML = `                           <td>${stdArr.length}</td>
                                                <td>${std_obj.fname} ${std_obj.lname}</td>
                                                <td>${std_obj.email}</td>
                                                <td>${std_obj.contact}</td>
                                                <td class="text-center">
                                                     <i onclick=OnEdit(this)
                                                      class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                                 </td>
                                                <td class="text-center">
                                                   <i onclick=OnRemove(this)
                                                   class="fa-solid fa-trash fa-2x text-danger" role="button"></i>

                                                </td>`
                                                stdContainer.append(tr)
                                                snackbar(`new Student is ${std_obj.fname} ${std_obj.lname} added successfully!!!`)

}

function OnRemove(ele){
    let REMOVE_ID = ele.closest('tr').id
    let getconfirm = confirm(`Are You Sure You wnat To remove This Stident With id ${REMOVE_ID}`)
    if(getconfirm){
        let getindex = stdArr.findIndex((t)=>{
            return t.stdid === REMOVE_ID
        })
        stdArr.splice(getindex,1)
        ele.closest('tr').remove()

        let ALLTDS = [...document.querySelectorAll('#stdContainer tr td:first-child')]
        ALLTDS.forEach((td,i)=>{
            td.innerHTML = i+1
        })
        snackbar(`The Student ${REMOVE_ID} is remove successfully!!!`)
    }
}

let EDIT_ID;
function OnEdit(ele){
    EDIT_ID = ele.closest('tr').id
    let EDIT_OBJ = stdArr.find((t)=>{
        return t.stdid === EDIT_ID
    })
    fnamecontrol.value = EDIT_OBJ.fname
    lnamecontrol.value = EDIT_OBJ.lname
    emailcontrol.value = EDIT_OBJ.email
    contactcontrol.value = EDIT_OBJ.contact

    addstsbtn.classList.add('d-none')
    updatestdbtn.classList.remove('d-none')

}
function onupdatestd(eve){
    let UPDATED_OBJ = {
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdid : EDIT_ID
    }
    StdForm.reset()
    let getindex = stdArr.findIndex((t)=>{
        return t.stdid === EDIT_ID
    })
    stdArr[getindex] = UPDATED_OBJ
    let tr = [...document.getElementById(EDIT_ID).children]
    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`
    tr[2].innerText = `${UPDATED_OBJ.email}`
    tr[3].innerText = `${UPDATED_OBJ.contact}`

    addstsbtn.classList.remove('d-none')
    updatestdbtn.classList.add('d-none')

    snackbar(`The studnet Is ${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname} is Updated Successfully!!!`)
}

StdForm.addEventListener('submit',onstdsubmit)
updatestdbtn.addEventListener('click',onupdatestd)