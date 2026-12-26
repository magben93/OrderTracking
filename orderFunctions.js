
function loadListByDate(){
    let list = orderList;
    /*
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
        */
// load HTML
    let mainZone = document.getElementById("main");
    mainZone.innerHTML='';

    for(let k = 0; k<controlDateList.length; k++){
        mainZone.innerHTML += '<section class="layer-1" id="'+controlDateList[k]+'">'+
            '<p class="date">'+controlDateList[k]+'</p></section>'
            for(let i = 0; i<tempList.length ; i++){
            if(controlDateList[k]===tempList[i].dueDate){
                let htmlItemListTemplate = ''
                for(let j = 0; j < tempList[i].items.length; j++){
                    htmlItemListTemplate += '<li class="item">'+
                        '<span class="iName">'+tempList[i].items[j].iName+'</span>'+
                        '<span class="iAmmo">'+tempList[i].items[j].iNum+'('+tempList[i].items[j].bNum+')</span>'+
                        '<input class="iCom" type="text" placeholder="comment">'+
                        '<button class="iRBut" onclick="">oK</button>'+
                    '</li>'
                }
            
                document.getElementById(controlDateList[k]).innerHTML += '<section class="layer-2">'+
                        '<div class="clientData">'+
                            '<span class="cName">'+tempList[i].cName+'</span>'+
                            '<span class="dueDate">'+tempList[i].dueDate+'</span>'+
                            '<span class="cCom">'+tempList[i].cCom+'</span>'+
                            '<span class="oButtons">'+
                                '<button>Archive</button>'+
                                '<button>Edit</button>'+
                                '<button>PDF</button>'+
                            '</span>'+
                        '</div><div class="layer-3">'+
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
        mainZone.innerHTML += '<section class="layer-2" id="'+controlDateList[i]+'">'+
            '<p class="clientData">'+controlDateList[i]+'</p></section>';
        for(let j = 0; j<tempItemList[i].items.length;j++){
            document.getElementById(controlDateList[i]).innerHTML += 
            '<li><span>'+tempItemList[i].items[j].iName+'</span><span> - '+tempItemList[i].items[j].iNum+
            ' ('+tempItemList[i].items[j].bNum+')</span></li>'
        }
        
    }

    console.log(tempItemList)
}
