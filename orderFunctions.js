
function loadListByDate(){
    let list = orderList;
    
// load HTML
    let mainZone = document.getElementById("main");
    mainZone.innerHTML='';

    for(let k = 0; k<controlDateList.length; k++){
        mainZone.innerHTML += '<section class="layer-01" id="'+controlDateList[k]+'">'+
            '<p class="date">'+controlDateList[k]+'</p></section>'
            for(let i = 0; i<tempList.length ; i++){
            if(controlDateList[k]===tempList[i].dueDate){
                let htmlItemListTemplate = ''
                for(let j = 0; j < tempList[i].items.length; j++){
                    let x ='<input class="iCom" id="com-'+i+'-'+j+'" type="text" placeholder="comment">';
                    if (tempList[i].items[j].iCom !== ''){
                        x='<span class="iCom">'+tempList[i].items[j].iCom+'</span>'
                    }
                    htmlItemListTemplate += '<li class="item">'+
                        '<span class="iName">'+tempList[i].items[j].iName+'</span>'+
                        '<span class="iAmmo">'+tempList[i].items[j].iNum+'('+tempList[i].items[j].bNum+')</span>'+
                        x+
                        '<button class="iRBut" onclick="completeItem('+i+','+j+')">oK</button>'+
                    '</li>'
                }
            
                document.getElementById(controlDateList[k]).innerHTML += '<section class="layer-02">'+
                        '<div class="clientData">'+
                            '<span class="cName">'+tempList[i].cName+'</span>'+
                            '<span class="dueDate">'+tempList[i].dueDate+'</span>'+
                            '<span class="cCom">'+tempList[i].cCom+'</span>'+
                            '<span class="oButtons">'+
                                '<button onclick="archiveOrder('+i+')">Archive</button>'+
                                '<button>Edit</button>'+
                                '<button>PDF</button>'+
                            '</span>'+
                        '</div><div class="layer-03">'+
                            htmlItemListTemplate+
                            '</div></section>'
            }}}
};

function loadListByItem(){
    let list = orderList;
    let controlDate = [];
    let mainZone = document.getElementById("main");
    mainZone.innerHTML = ''
    let tempItemList = [];

    for (let i =0; i<list.length ; i++){
        if(!controlDate.includes(list[i].dueDate)){
            controlDate.push(list[i].dueDate)
            tempItemList.push({dueDate:list[i].dueDate , cItems:[] , items:[]})
        }
    };
    for (let i =0; i<list.length ; i++){
        for (let j =0; j<list[i].items.length ; j++){
            let x = controlDate.indexOf(list[i].dueDate);
            if(!tempItemList[x].cItems.includes(list[i].items[j].iName)){
                tempItemList[x].cItems.push(list[i].items[j].iName);
                tempItemList[x].items.push({iName : list[i].items[j].iName, iNum: list[i].items[j].iNum, bNum: list[i].items[j].bNum} )
            }
            else {
                let y = tempItemList[x].cItems.indexOf(list[i].items[j].iName);
                tempItemList[x].items[y].iNum += list[i].items[j].iNum;
                tempItemList[x].items[y].bNum += list[i].items[j].bNum;
            }
    }}
    for(let i = 0; i<tempItemList.length; i++){
        mainZone.innerHTML += '<section class="layer-11" id="'+controlDateList[i]+'">'+
            '<p class="clientData">'+controlDateList[i]+'</p></section>';
        for(let j = 0; j<tempItemList[i].items.length;j++){
            document.getElementById(controlDateList[i]).innerHTML += 
            '<li><span>'+tempItemList[i].items[j].iName+'</span><span> - '+tempItemList[i].items[j].iNum+
            ' ('+tempItemList[i].items[j].bNum+')</span></li>'
        }
    }
};
function completeItem(x,y){
    orderList[x].items[y].iCom = document.getElementById('com-'+x+'-'+y).value;
    loadListByDate();
};

function archiveOrder(x){
    orderList.splice(x,1);
    loadListByDate();
};

function removeFromTempOrderList(){};

function addOrderToOrderList(){
    let newOrder = {dueDate:'',cName:'',oID:'',cCom:'',items:[]};

    let newCName = document.getElementById("newCName");
    if (newCName.value === ''){sgww('no client name')}
    else newOrder.cName = newCName.value;

    let dueDate = document.getElementById("newDueDate").innerHTML;
    let cCom = document.getElementById("newCCom").innerHTML;
    let items = [{iName:'Szeletelt borsos pastrami 500g',iH:false,iF:false,iNum:36,bNum:3,iLOT:'',iExpDate:'',iCom:'',iReady:false},];

    console.log(newOrder)
};

function sgww (msg){
    let errorSpace = document.getElementById("ERROR")
    if (msg === 0){
        errorSpace.innerHTML=''
    }
    else {
        errorSpace.innerHTML= '<p>'+msg+'<button onclick="sgww(0)">oK</button> </p>'
    }
}