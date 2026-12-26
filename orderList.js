let list = [
    {dueDate:'2027-01-05',cName:'Kanári Kft.',oID:'0',cCom:'RO címkét kérnek',items:[
        {iName:'Tepertőkrém 180g',iH:false,iF:false,iNum:15,bNum:1,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Kacsamáj terrin 950g',iH:true,iF:false,iNum:8,bNum:2,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Libamáj terrin 200g',iH:false,iF:false,iNum:12,bNum:2,iLOT:'26120201',iExpDate:'2027-05-11',iCom:'',iReady:false},
    ]},
    {dueDate:'2027-01-12',cName:'Kanári Kft.',oID:'2',cCom:'RO címkét kérnek',items:[
        {iName:'Tepertőkrém 180g',iH:false,iF:false,iNum:30,bNum:2,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Füstölt kacsmell',iH:false,iF:true,iNum:10,bNum:2,iLOT:'',iExpDate:'',iCom:'Lot:26050801',iReady:false},
    ]},
    {dueDate:'2027-01-19',cName:'MadárMarcsiBoltja',oID:'3',cCom:'',items:[
        {iName:'Szeletelt borsos pastrami 500g',iH:false,iF:false,iNum:36,bNum:3,iLOT:'',iExpDate:'',iCom:'',iReady:false},
    ]},
    {dueDate:'2027-01-05',cName:'MadárMarcsiBoltja',oID:'3',cCom:'',items:[
        {iName:'Szeletelt borsos pastrami 500g',iH:false,iF:false,iNum:36,bNum:3,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Szeletelt natúr pastrami 500g',iH:false,iF:false,iNum:36,bNum:3,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Libamáj terrin 200g',iH:false,iF:false,iNum:24 ,bNum:4,iLOT:'',iExpDate:'',iCom:'',iReady:false},
    ]},
    {dueDate:'2027-01-05',cName:'SzárnyasKertKft.',oID:'1',cCom:'Nem kell lezárni a kartont',items:[
        {iName:'Szeletelt natúr pastrami 500g',iH:false,iF:false,iNum:16,bNum:1,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Szeletelt borsos pastrami 500g',iH:false,iF:false,iNum:32,bNum:2,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Libamáj terrin 200g',iH:false,iF:false,iNum:18,bNum:3,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Kacsamáj terrin 200g',iH:false,iF:false,iNum:6,bNum:1,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Tepertőkrém 180g',iH:false,iF:false,iNum:30,bNum:2,iLOT:'',iExpDate:'',iCom:'',iReady:false},
    ]},
    {dueDate:'2027-01-26',cName:'Kanári Kft.',oID:'2',cCom:'RO címkét kérnek',items:[
        {iName:'Tepertőkrém 180g',iH:false,iF:false,iNum:30,bNum:2,iLOT:'',iExpDate:'',iCom:'',iReady:false},
        {iName:'Füstölt kacsmell',iH:false,iF:true,iNum:10,bNum:2,iLOT:'',iExpDate:'',iCom:'Lot:26050801',iReady:false},
    ]},

]

let orderList = list;
let controlDateList = [];
let tempList=[];
// get list sorted by date
for(let i = 0; i <list.length ; i++){
    if(!controlDateList.includes(list[i].dueDate)){
        controlDateList.push(list[i].dueDate)
    }};
for (let j = 0; j<controlDateList.length ; j++){
    for(let i = 0; i <list.length ; i++){
        if(controlDateList[j]===list[i].dueDate){
            tempList.push(list[i])
        }
    }};
orderList = tempList