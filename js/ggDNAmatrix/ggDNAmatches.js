// ggDNAmatches

/*

  // DNAMatches table in the database:
  =================================================
  dmID    Primary bigint      auto-increwent
  dmTester1ID     int         
  dmTester2ID     int         
  dmTestID        int         
  dmType          varchar(10) e.g. 1,2, 8, 8
  dmMatrixID      int         
  dmAmount        varchar(10) 
  dmNotes         varchar(250)  
  dmInfo          varchar(200)  
  dmCellID        varchar(20) 
  dmTestTag       varchar(5)  e.g. 1,2, 8a, 8c
  dmAppTestID     float       e.g. 1, 2, 8.1, 8.3


  // LOADING Matrix Details from the SQL database:
  =================================================
  TheMatrixesDetails = await retrieveFromSQL("getMatrixDetails",["ID=" + ID]);
  currentMatrix.details = TheMatrixesDetails;

{
    "matrix": {    },
    "testerList": [ {}, {}    ],
    "ancestorList": [ {}, {}    ],
    "DNAmatchList": [
        {
            "dmID": "2",
            "dmTester1ID": "11",
            "dmTester2ID": "14",
            "dmTestID": "2",
            "dmType": "auDNA",
            "dmMatrixID": "9",
            "dmAmount": "312 cM",
            "dmNotes": "2C1R",
            "dmInfo": "7 segments",
            "dmCellID": "11x14",
            "dmTestTag": "2",
            "dmAppTestID": "2"
        },
        {
            dmAmount: "1GD" , 
            dmAppTestID: "8.3" , 
            dmCellID: "14x113" , 
            dmID: "1384" , 
            dmInfo: "111 markers" , 
            dmMatrixID: "9" , 
            dmNotes: "better test" , 
            dmTestID: "8" , 
            dmTestTag: "8c" , 
            dmTester1ID: "14" , 
            dmTester2ID: "113" , 
            dmType: "yDNA" , 
        }
    ],
    "ownerList": [ {}    ],
    "adminList": [ {}    ],
    "contributorList": [ {}    ],
    "viewerList": [],
    "testerMatchList": [ {}    ],
    "numTesters": 6,
    "numAncestors": 2,
    "numDNAmatches": 17,
    "numowners": 1,
    "numadmins": 3,
    "numcontributors": 1,
    "numviewers": 0,
    "accessList": [
        {
            "adminID": "1",
            "adminMatrixID": "9",
            "adminWTNum": "19066309",
            "adminWTID": "Clarke-11007",
            "adminName": "Greg Clarke",
            "adminSettings": "view:all",
            "adminLastLogin": "2025-08-07 20:27:31",
            "adminRole": "owner"
        },
    ],
    "numaccesss": 1,
    "numTesterMatches": 3
}
  
  // currentDNAtestersTestsCrossMatrix - object with pairing objects inside, grouped by test type
  =================================================
  example:

  { 
    "11x14" : {},
    "11x18" : {},
    "11x19" : {},
    "11x113" : {},
    "14x18" : {},
    "14x19" : {},
    "19x113" : {},
  }


  example of a test cross matrix object 

  "11x14" : {
          "CellID": "11x19",
          "Tester1ID": "11",
          "Tester2ID": "19",
          "auTests": {
              "2": {
                  "Amount": "47 cM",
                  "Info": "2 segs",
                  "Notes": "French cousin"
              },
              "40": {
                  "Amount": "42 cM",
                  "Info": "3 segs",
                  "Notes": "ged"
              }
          },
          "mtTests": {
              "7": {
                  "Amount": "42 cM",
                  "Info": "2 segs",
                  "Notes": "un cousin français"
              }
          },
          "yTests": {
              "8c": {
                  "Amount": "1GD",
                  "Info": "",
                  "Notes": "common anc: Wm Douglass Sr"
              }
          },
          "auDNAnum": 2,
          "mtDNAnum": 1,
          "yDNAnum": 1
    }

  // matrixStatus - object with top level stats
  =================================================
  example:
    {
        "loaded": true,
        "numTesters": 6,
        "numAncestors": 2,
        "numDNAmatches": 17,
        "haveEditRights": true,
        "numOwners": 1,
        "numAdmins": 3,
        "numContributors": 1,
        "numViewers": 0,
        "numWithAccess": 5
    }


  // var appDNAtestTypesByIDtag = {
  =================================================      
      "1" : {id2:1, idTag:"1", type:"auDNA", name:"23andMe"},
      "2" : {id2:2, idTag:"2", type:"auDNA", name:"AncestryDNA"} , 
      "6" : {id2:6, idTag:"6", type:"auDNA", name:"Family Tree DNA - Family Finder "} , 
      "40" : {id2:40, idTag:"40", type:"auDNA", name:"GEDmatch"} , 
      "13" : {id2:13, idTag:"13", type:"auDNA", name:"Living DNA"},  
      "12" : {id2:12, idTag:"12", type:"auDNA", name:"MyHeritage DNA"} , 
      "9" : {id2:9, idTag:"9", type:"auDNA", name:"Other auDNA"} , 
      
      "4" : {id2:4, idTag:"4", type:"mtDNA", name:"AncestryDNA Maternal Lineage"} , 
      "7" : {id2:7, idTag:"7", type:"mtDNA", name:"Family Tree DNA - Full Sequence"} , 
      "41" : {id2:41, idTag:"41", type:"mtDNA", name:"mitoYDNA"} , 
      "10" : {id2:10, idTag:"10", type:"mtDNA", name:"Other mtDNA"} , 

      "3" : {id2:3, idTag:"3", type:"yDNA", name:"AncestryDNA Paternal Lineage"} , 
      "8a" : {id2:8.1, idTag:"8a", type:"yDNA", name:"Family Tree DNA - 37 marker "} , 
      "8b" : {id2:8.2, idTag:"8b", type:"yDNA", name:"Family Tree DNA - 67 marker "} , 
      "8c" : {id2:8.3, idTag:"8c", type:"yDNA", name:"Family Tree DNA - 111 marker "} , 
      "8h" : {id2:8.8, idTag:"8h", type:"yDNA", name:"Family Tree DNA - BigY "} , 
      "42" : {id2:42, idTag:"42", type:"yDNA", name:"mitoYDNA"} , 
      "11" : {id2:11, idTag:"11", type:"yDNA", name:"Other Y DNA"} , 
};      


*/

function showMatchesPopup( matrixIndex ){
  console.log("Show the MATCHES popup for ", matrixIndex);

  if (document.getElementById("matchesDIV").style.display != "none" && matrixIndex == currentMatrixMatchPopup) {
    document.getElementById("matchesDIV").style.display = "none";
    return;
  }

  currentMatrixMatchPopup = matrixIndex;


  for (var tNum = 1; tNum <= 2; tNum++) {
    
    let theTester = currentMatrix.testerCrossReference[ currentDNAtestersTestsCrossMatrix [matrixIndex]["Tester"+tNum+"ID"] ];
    let theID = theTester.WTnum;
    let theTesterInList = currentMatrix.details.testerList[ theTester.i ];

    console.log({theID});
    console.log({theTester});
    console.log({theTesterInList});

    if (!thePeopleList[theID] && theTesterInList.testerType == "O" && !thePeopleList["O" + theID]) {
      // create a record for this person:
      thePeopleList["O" + theID] = {
          RealName : theTesterInList.testerName ,
          LastNameAtBirth : "" ,
          Gender : theTesterInList.testerGender ,
          Id : "O" + theID,
          IsLiving : theTesterInList.testerLiving ,      
       }
      theID = "O" + theID; 

    } else if (!thePeopleList[theID] && theTesterInList.testerType == "O" && thePeopleList["O" + theID]) {
      theID = "O" + theID; 
    } 


    if (thePeopleList[theID]) {
      console.log(thePeopleList[theID].RealName,thePeopleList[theID].LastNameAtBirth);


      if (thePeopleList[theID].PhotoData && thePeopleList[theID].PhotoData.url && thePeopleList[theID].PhotoData.url > "") {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com" + thePeopleList[theID].PhotoData.url;

      } else if (thePeopleList[theID].Gender) {
        if (thePeopleList[theID].Gender[0] == "M") {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com/images/icons/male.gif";
        } else if (thePeopleList[theID].Gender[0] == "F") {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com/images/icons/female.gif";
        } 
      } else {
          document.getElementById("matchesDivIMG" + tNum).src = "https://www.wikitree.com/images/icons/no-gender.gif";        
      }

      document.getElementById("matchesDivIMG" + tNum).href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;
      // document.getElementById("matchesDivWikiTreeID").innerText = thePeopleList[theID].Name;
      // document.getElementById("matchesDivCopyButton").setAttribute("data-copy-text",thePeopleList[theID].Name);

      document.getElementById("matchesDivNameAtag" + tNum).innerText = thePeopleList[theID].RealName + " "  + thePeopleList[theID].LastNameAtBirth;
      document.getElementById("matchesDivNameAtag" + tNum).href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;

      // let TreeAppsURLstarter = "https://www.wikitree.com/apps/"+WikiTree_UserName1+"#name="+thePeopleList[theID].Name+"&view=";

      // let treeAppsList = ["fanchart","descendants","superbig"];
      // for (var i = 0; i < treeAppsList.length; i++) {
      //   document.getElementById("matchesDivURL4" + treeAppsList[i] ).href = TreeAppsURLstarter + treeAppsList[i];
      // }

      let birthHTML = "<B>b. ";
      let birthDateAdded = false;
      if (thePeopleList[theID].BirthDate && thePeopleList[theID].BirthDate > "") {
        birthHTML += thePeopleList[theID].BirthDate;
        birthDateAdded = true;
      } else if (thePeopleList[theID].BirthDateDecade && thePeopleList[theID].BirthDateDecade > "") {
        birthHTML += thePeopleList[theID].BirthDateDecade;
        birthDateAdded = true;
      }
      birthHTML += "</B>";
      if (thePeopleList[theID].BirthLocation && thePeopleList[theID].BirthLocation > "") {
        if (birthDateAdded) {
          birthHTML += ", ";
        }
        birthHTML += thePeopleList[theID].BirthLocation;
      }
        
      birthHTML += "<br/>";
      console.log({theTester});
      if (theTesterInList.testerHaploMT  && theTesterInList.testerHaploMT  > "") {
        birthHTML += "<span style='color:red; font-weight:bold;'>" + theTesterInList.testerHaploMT  + "</span><BR/>";
      }
      if (theTesterInList.testerHaploY  && theTesterInList.testerHaploY  > "") {
        birthHTML += "<span style='color:blue; font-weight:bold;'>" + theTesterInList.testerHaploY  + "</span><BR/>";
      }
       


      birthHTML += "<br/>";
      document.getElementById("matchesDivVITALbirth" + tNum).innerHTML = birthHTML;
    }

    let DNAtestInfoHTML = listThisPairsMatches( matrixIndex) ;
    document.getElementById("matchesDivDNAtestInfoTD").innerHTML = DNAtestInfoHTML;

   let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];
   let numOfMatches = 0;
   let areNoneText = "";
   if (thisPairsMatches) {
      numOfMatches = thisPairsMatches.auDNAnum +  thisPairsMatches.mtDNAnum +  thisPairsMatches.yDNAnum ;
   }
   if (numOfMatches == 0) {
    areNoneText = "There is no ";
   }
    document.getElementById("matchesDIVaddS").innerText = (numOfMatches > 1 ? "es" : "") ;
    document.getElementById("matchesDIVareNone").innerText = areNoneText;
  
    // document.getElementById("matchesDivVITALdeath").innerHTML = deathHTML;
    if (document.getElementById("matchesDIV").style.display == "none") {
      document.getElementById("matchesDIV").style.top = "500px";
    }
    document.getElementById("matchesDIV").style.display = "revert";
  }

}


function updateDNAmatches(updateType = 0) {

  console.log("GOING to updateDNAmatches NOW !!!",{updateType});

  let numTimesThroughLoop = currentMatrix.details.testerList.length;
  if (updateType > 0) {
    numTimesThroughLoop = allDNAtestTypes.length;
  }

  let rowNum = 0;
  for (var i = 0; i < numTimesThroughLoop; i++) {
    let thisRow = document.getElementById("DNAmatchRowID_" + i) ;
    console.log({thisRow});
    let thisRowID = "";
    let thisRowAmount = "";
    let thisRowInfo = "";
    let thisRowNotes = "";
    if (thisRow) {
      thisRowID = thisRow.value;
      thisRowAmount = document.getElementById("DNAmatchAmount_" + i).value.trim();
      thisRowInfo = document.getElementById("DNAmatchAddlInfo_" + i).value.trim();
      thisRowNotes = document.getElementById("DNAmatchNotes_" + i).value.trim();
      console.log("Found something at row ", i, {thisRowID}, {thisRowAmount},thisRowInfo,thisRowNotes);

      let RowIDarray = thisRowID.split("_");
      let thisMatchCellID = RowIDarray[0];
      let testerIDsArray = thisMatchCellID.split("x");
      let thisMatchType = RowIDarray[1];
      let thisMatchBin = RowIDarray[1].replace("DNA","Tests");
      let thisMatchTestTag = RowIDarray[2];

      let needToUpdate = false;

      // Do we NEED to update ??
      if (!currentDNAtestersTestsCrossMatrix[thisMatchCellID] || !currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin] || !currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin][thisMatchTestTag]) {
        // no existing record for this CrossMatrix
      	if (thisRowAmount == "" && thisRowInfo == "" && thisRowNotes == "" ) {
      			// nothing to see here ... if it is a null record, no need to add an empty result
      	} else {
            // however, if there is some amount or info or notes, we need to do an update and create a record
	      		needToUpdate = true;
	      }

      } else {
        // there is an existing entry in the Cross Matrix
      	let oldMatch = currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin][thisMatchTestTag];
      	if (thisRowAmount != oldMatch.Amount || thisRowInfo != oldMatch.Info || thisRowNotes != oldMatch.Notes ) {
          // and... the values entered differ from the existing one .... so need to do an update
      		needToUpdate = true;
      	}
      }


      if (needToUpdate == true) {
            if (!currentDNAtestersTestsCrossMatrix[thisMatchCellID]) {
              currentDNAtestersTestsCrossMatrix[thisMatchCellID] = {};
            }
            if (!currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin]) {
              currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin] = {};
            }
            currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin][thisMatchTestTag] = {"Amount":thisRowAmount,"Info":thisRowInfo,"Notes":thisRowNotes};
            console.log("Creating a new entry for ",thisMatchCellID, thisMatchBin, thisMatchTestTag,":",currentDNAtestersTestsCrossMatrix[thisMatchCellID][thisMatchBin][thisMatchTestTag]);

            if (thisRowAmount == "" && thisRowInfo == "" && thisRowNotes == "" ) {
              console.log("Need to REMOVE" ,  thisMatchCellID + "_" + thisMatchType + "_" + thisMatchTestTag);
            	removeDNAmatch( thisMatchCellID + "_" + thisMatchType + "_" + thisMatchTestTag );
            } else {
            	updateDNAmatchInDatabase(RowIDarray, thisRowAmount,thisRowInfo,thisRowNotes);
            }

      
      
            let foundRecordInCurrentDetails = false;
            for (var j = 0; j < currentMatrix.details.DNAmatchList.length; j++) {
              let thisMatch = currentMatrix.details.DNAmatchList[j];
              if (thisMatchCellID == thisMatch.dmTester1ID + "x" + thisMatch.dmTester2ID  && thisMatchTestTag == thisMatch.dmTestTag) {
                console.log("Found a match to update : ", thisMatch);
                thisMatch.dmAmount = thisRowAmount;
                thisMatch.dmInfo = thisRowInfo;
                thisMatch.dmNotes = thisRowNotes;
                foundRecordInCurrentDetails = true;

                if (thisRowAmount == "" && thisRowInfo == "" && thisRowNotes == "" ) {
                  currentMatrix.details.DNAmatchList.splice(j,1); // REMOVE the Null Record from the DNAmatchList
                }
                break;
              }
            }

	      if ((thisRowAmount > "" || thisRowInfo > "" || thisRowNotes > "" ) && foundRecordInCurrentDetails == false) {
          let thisDNAtestByTag = appDNAtestTypesByIDtag[thisMatchTestTag];
	          // need to update
	        console.log("Need to update the currentMatrix details DNAmatchList by ADDING IT");
	        currentMatrix.details.DNAmatchList.push({
             dmAmount:  thisRowAmount,
             dmAppTestID: thisDNAtestByTag.id2,
             dmCellID: thisMatchCellID,             
             dmID:0,
             dmInfo:thisRowInfo,
             dmMatrixID : currentMatrix.matrixID , 
             dmNotes:thisRowNotes ,
             dmTestID: Math.floor(thisDNAtestByTag.id2) , 
             dmTestTag:  thisMatchTestTag,
             dmTester1ID:testerIDsArray[0],
             dmTester2ID:testerIDsArray[1],
             dmType:thisMatchType,
           });
	      }
      }



    }
    
  }

  // UPDATE the numDNAmatches variables
  let newNumMatches = 0;
  for (var j = 0; j < currentMatrix.details.DNAmatchList.length; j++) {
      let thisMatch = currentMatrix.details.DNAmatchList[j];
      if ( thisMatch.dmAmount > "" || thisMatch.dmInfo > "" || thisMatch.dmNotes > "" ) {
      	newNumMatches++;
      }
  }

  currentMatrix.details.numDNAmatches = newNumMatches;
  matrixStatus.numDNAmatches = newNumMatches;
  updateButtonBarIconsAndCounters("toggleMode9");
  console.log({currentDNAtestersTestsCrossMatrix});
}

async function updateDNAmatchInDatabase(RowIDarray, thisRowAmount,thisRowInfo,thisRowNotes) {
  let testerIDsArray = RowIDarray[0].split("x");
  let thisTestObject = {};

  for (var i = 0; i < appDNAtestTypes.length; i++) {
    if (appDNAtestTypes[i].idTag == RowIDarray[2]) {
      thisTestObject = appDNAtestTypes[i];
      break;
    }
  }


  let updateObj = {
    Tester1ID:testerIDsArray[0],
    Tester2ID:testerIDsArray[1],
    TestID : Math.floor(thisTestObject.id2),
    Type : RowIDarray[1],
    TestTag : RowIDarray[2],
    MatrixID : currentMatrix.matrixID,
    CellID : RowIDarray[0],
    AppTestID : thisTestObject.id2,
    Amount : thisRowAmount,
    Info : thisRowInfo,
    Notes : thisRowNotes,
  }

  console.log({updateObj});

  let updateParameters = ["ID=" + currentMatrix.matrixID, 
    "Tester1ID=" + updateObj.Tester1ID ,
    "Tester2ID=" + updateObj.Tester2ID ,
    "TestID=" + updateObj.TestID ,
    "Type=" + updateObj.Type ,
    "TestTag=" + updateObj.TestTag ,
    "MatrixID=" + updateObj.MatrixID ,
    "CellID=" + updateObj.CellID ,
    "AppTestID=" + updateObj.AppTestID ,
    "Amount=" + updateObj.Amount ,
    "Info=" + updateObj.Info ,
    "Notes=" + updateObj.Notes 
  ]

  await retrieveFromSQL("updateDNAmatch",updateParameters);
}


function showListOfMatches( listObj ) {
  document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "Full DNA Matches Matrix";
  console.log({listObj});
  updateTestsCrossMatrix (); 

  // SETUP the LIST of THINGS with a TITLE, and a BACK link, and a SHOW EXTENDED FIELDS checkbox
  // ========================

  addInfoBtn = `<button class="small" style="margin-right:4px; border-radius:30px;background-color:green;color:white;font-weight:bold; padding:1px 5px 1px 5px; ">+</button>`;
  addEditBtn =   "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />";
  // addInfoBtn = `<button class="small" onclick="showPersonPopup(` + ID + `);" style="margin-right:4px; border-radius:30px;background-color:lime;color:white;font-weight:bold; padding:1px 7px 1px 7px; ">+</button>`;
  // addEditBtn =  "<A onclick=editThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";
      

  let theInnerHTML = "<TR><TD>"+
    "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>"+
    "<H2>" + listObj.num  + " " + listObj.singleThingName + (listObj.num == 1 ? "" : "es") + "</H2>" +
     "<P align=left><label><input onclick='showExtraMatchInfo();' type=checkbox id=showExtraMatchInfoCheckBox value=1 />show extra info</label>&nbsp;&nbsp;";

     if (currentMatrix.adminRole != "viewer") { 
      theInnerHTML += "<label id=showExtraIconsLABEL><input onclick='showExtraIcons();' type=checkbox id=showExtraIconsCheckBox value=1 "+ (listObj.extraIcons == true? "checked" : "") +" />show "+ addInfoBtn + addEditBtn+"</label>";
    }

      theInnerHTML += "</P>" ;
    

  theInnerHTML += "<TABLE border=1>";


  // SETUP the LIST of THINGS with the COLUMN HEADERS for the Testers  (column headings)
  // ========================
  theInnerHTML += "<TR><TD>Matches:</TD>";
  
  for (var j = 0; j < currentMatrix.details.testerList.length; j++) {
    theInnerHTML += "<TH colspan=2 style='padding:5px;'>" + currentMatrix.details.testerList[j].testerName  + "</TH>";
  }
  theInnerHTML += "</TR>";

 
  // SETUP the LIST of THINGS with the individual ROWS of content - one for each Tester again
  // ========================
  for (var j = 0; j < currentMatrix.details.testerList.length; j++) {

      theInnerHTML += "<TR>" + "<TH style='padding:5px;'>" + currentMatrix.details.testerList[j].testerName  + "</TH>";

      for (var k = 0; k < currentMatrix.details.testerList.length; k++) {
          if (j==k) {
            theInnerHTML += "<TD colspan=2 style='background-color:lightgray';>&nbsp;</TD>";
          } else {
            let theSummary = summarizeDNAmatchesBetween(j,k);
              let minTesterID = Math.min(currentMatrix.details.testerList[j].testerID, currentMatrix.details.testerList[k].testerID);
              let maxTesterID = Math.max(currentMatrix.details.testerList[j].testerID, currentMatrix.details.testerList[k].testerID);
            if (theSummary.length > 0) {
              theSummary += "</TD><TD align=right valign=top style='border-left:none;'>" + addSpecialButton( "info", "showMatchesPopup",  minTesterID + "x" + maxTesterID )  + (listObj.extraIcons == true? addSpecialButton( "edit", "showAddEditMatchesBetweenPair",  minTesterID + "x" + maxTesterID ) : "") ;
              theInnerHTML +=  "<TD style='padding:5px; border-right:none;'>" + theSummary + "</TD>";
            } else {
              theInnerHTML += "<TD colspan=2 align=center>&nbsp;"+ (listObj.extraIcons == true? addSpecialButton( "add", "showAddEditMatchesBetweenPair",  minTesterID + "x" + maxTesterID ) : "") +"</TD>";
            }
          }
      }

      theInnerHTML += "</TR>";

  }

  theInnerHTML += "</TABLE>";



  if (listObj.addFn > "") {
    theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.addFn + " class=small>Add " + listObj.singleThingName + "</button></P>";
  }
  if (listObj.subFn > "") {
    theInnerHTML += "<P align=center><button  class='small bkgdDarkRed' onclick=" + listObj.subFn + " class=small>Remove " + listObj.singleThingName + "</button></P>";
  }

  theInnerHTML += "</TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

function showExtraMatchInfo() {
  let doShow = false;
  let showCheckBox =  document.getElementById("showExtraMatchInfoCheckBox");
  if (showCheckBox && showCheckBox.checked == true) {
    doShow = true;
  }

  $(".DNAmatchExtraInfo").map(function() { this.style.display = (doShow == false ? "none" : "revert") ; });

}



function showAddEditMatchesBetweenPairSelected(num) {
  updateDNAmatches(1);
  let pairCode = document.getElementById("tester"+num+"SELECT").value;
  let testerIDs = pairCode.split("x");
  if (testerIDs[0] * 1.0 > testerIDs[1] * 1.0) {
    pairCode = testerIDs[1] + "x" + testerIDs[0];
  }
  showAddEditMatchesBetweenPair(pairCode);
}

function showAddEditMatchesBetweenPair(pairCode) {
  console.log("showAddEditMatchesBetweenPair", {pairCode});
  updateTestsCrossMatrix (); 
  let theInnerHTML = "<TR><TD colspan=4><H2>Add / Edit DNA match info between Testers</H2></TD></TR>";
  theInnerHTML += "<TR><TD colspan=4 align=right><button onclick='updateDNAmatches(1);' class=small>Update</button></TD></TR>";
  let testerIDs = pairCode.split("x");
  let yDNAisOK = true;

  let dropDownHTML1 = "<SELECT onchange='showAddEditMatchesBetweenPairSelected(1);' id=tester1SELECT>"
  let dropDownHTML2 = "<SELECT onchange='showAddEditMatchesBetweenPairSelected(2);' id=tester2SELECT>"
  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
      // let isThisTesterFemale = (currentMatrix.details.testerList[i].testerGender[0] == "F");
      let is1Checked = (currentMatrix.details.testerList[i].testerID == testerIDs[0]);
      let is2Checked = (currentMatrix.details.testerList[i].testerID == testerIDs[1]);
      if (is1Checked && currentMatrix.details.testerList[i].testerGender[0] == "F") {
        yDNAisOK = false;
      } else if (is2Checked && currentMatrix.details.testerList[i].testerGender[0] == "F") {
        yDNAisOK = false;
      }
      dropDownHTML1 += "<OPTION value="+currentMatrix.details.testerList[i].testerID + "x" + testerIDs[1] + " " + (is1Checked?" selected":"") +">" + currentMatrix.details.testerList[i].testerName + "</OPTION>";
      dropDownHTML2 += "<OPTION value="+currentMatrix.details.testerList[i].testerID + "x" + testerIDs[0] + " " + (is2Checked?" selected":"") +">" + currentMatrix.details.testerList[i].testerName + "</OPTION>";
  }
  dropDownHTML1 += "</SELECT>";
  dropDownHTML2 += "</SELECT>";

  theInnerHTML += "<TR><TD colspan=4><TABLE align=center><TR>"+"<TD align=center>" + dropDownHTML1 + "</TD>"+ "<TD align=center> &nbsp;and&nbsp; </TD>" + "<TD align=center>" +  dropDownHTML2 + "</TD>" + "</TR>" + "</TABLE>";

  let theInnerTableHTML = "</TD></TR>";
  // let theInnerTableHTML = "<TABLE>";

  let theTester = 0;
  let thisTestIsYDNA = false;

  let theInnerRowsByTestType = {"auDNA" : "", "mtDNA":"", "yDNA":""};
  theInnerRowsByTestType["auDNA"] += "<TR style='border-top:solid red;'><TH valign=top colspan=4 align=left>Autosomal DNA</TH></TR>";
  theInnerRowsByTestType["mtDNA"] += "<TR style='border-top:solid red;'><TH valign=top colspan=4 align=left>Mitochondrial DNA</TH></TR>";
  theInnerRowsByTestType["yDNA"] += "<TR style='border-top:solid red;'><TH valign=top colspan=4 align=left>Y DNA</TH></TR>";

      for (var i = 0; i < appDNAtestTypes.length; i++) {
        if (!appDNAtestTypes[i] || !appDNAtestTypes[i].type) {
          continue;
        }
        let thisType =  appDNAtestTypes[i].type;
        let thisIDtag =  appDNAtestTypes[i].idTag;
        let thisTypeMini = thisType.replace("DNA","");

        theInnerRowsByTestType[thisType] += "<TR style='border-bottom:dotted blue;'><TD valign=top>" + appDNAtestTypes[i].name + "</TD>";

        // let thisMatchCellID = properCellID( currentMatrix.details.testerList[theTester].testerID + "x" + currentMatrix.details.testerList[i].testerID) ;

          let rowID = pairCode + "_" + thisType +"_" + thisIDtag ; //thisTestObject.idTag;
          let thisMatchCellID = pairCode;
          let thisTestObject = {TestBin:thisTypeMini + "Tests", idTag:thisIDtag};
          let thisRowAmount = "";
          let thisRowInfo = "";
          let thisRowNotes = "";
          let trashBtn = "";

          if ( currentDNAtestersTestsCrossMatrix[thisMatchCellID] &&  thisTestObject.TestBin > "" && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ] && currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ) {
            let thisMatchObject = currentDNAtestersTestsCrossMatrix[thisMatchCellID][ thisTestObject.TestBin ][ thisTestObject.idTag ] ;
            thisRowAmount = thisMatchObject.Amount;
            thisRowInfo = thisMatchObject.Info;
            thisRowNotes = thisMatchObject.Notes;
            trashBtn =  "<A onclick=trashThingFromList('DNAmatch','" + (rowID + "|" + i) + "');>" + "<IMG src=https://apps.wikitree.com/apps/clarke11007/pix/ggDNAmatrix/bin.png height=18px />" +"</A>";
          }
           
          theInnerRowsByTestType[thisType] += 
          "<input id=DNAmatchRowID_" + i + " type=hidden value=" + rowID + ">" + 
          "<TD><input class='lessPadding' id=DNAmatchAmount_" + i + " type=text size=10 value='" + thisRowAmount + "'></TD>"+
          "<TD><input class='lessPadding' id=DNAmatchAddlInfo_" + i + " type=text size=20 value='" + thisRowInfo + "'></TD>"+
          "<TD><textarea class='lessPadding' id=DNAmatchNotes_" + i + " rows=1 cols=80>"+thisRowNotes+"</textarea></TD>" +
          "<TD id=DNAmatchTrashTD_" + i + " >" + trashBtn + "</TD></TR>";


          
        }

  theInnerTableHTML += theInnerRowsByTestType["auDNA"] + theInnerRowsByTestType["mtDNA"] + (yDNAisOK == true ? theInnerRowsByTestType["yDNA"] : "");



     theInnerHTML += theInnerTableHTML + "</TABLE>";

  theInnerHTML += "<TR><TD colspan=4 align=center><button onclick='updateDNAmatches(1);showListMatches(true);'>View all DNA Matches</button></TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}


function summarizeDNAmatchesBetween(j, k) {
  let theSummary = "";
  let cellID = properCellID( currentMatrix.details.testerList[j].testerID + "x" + currentMatrix.details.testerList[k].testerID );

  for (var z = 0; z < currentMatrix.details.DNAmatchList.length; z++) {
    let thisMatch = currentMatrix.details.DNAmatchList[z];
    if (thisMatch.dmCellID == cellID) {
      theSummary += thisMatch.dmType + ": " + thisMatch.dmAmount + "<SPAN class=DNAmatchExtraInfo style='display:none;'>, "  + thisMatch.dmInfo + "<BR/><I>" + thisMatch.dmNotes + "</I></SPAN>" + "<BR/>";
    }

  }
  return theSummary;
  // return currentMatrix.details.testerList[j].testerName + " vs " + currentMatrix.details.testerList[k].testerName;
}

async function removeDNAmatch( popupID ) {
	console.log("removeDNAmatch",{popupID});
	let popupParts = popupID.split("|");
	let testParts = popupParts[0].split("_");
	let testerNums = testParts[0].split("x");
	let rowNum = popupParts[1];
  if (document.getElementById("DNAmatchAmount_" + rowNum) ) {
    document.getElementById("DNAmatchAmount_" + rowNum).value = "";
    document.getElementById("DNAmatchAddlInfo_" + rowNum).value = "";
    document.getElementById("DNAmatchNotes_" + rowNum).value = "";
    document.getElementById("DNAmatchTrashTD_" + rowNum).innerHTML = "";
  }
	for (var i = 0; i < currentMatrix.details.DNAmatchList.length; i++) {
		if (currentMatrix.details.DNAmatchList[i].dmTester1ID == testerNums[0] && currentMatrix.details.DNAmatchList[i].dmTester2ID == testerNums[1]) {
			if (currentMatrix.details.DNAmatchList[i].dmTestID == testParts[2] && currentMatrix.details.DNAmatchList[i].dmType == testParts[1]) {
				console.log("NEED to REMOVE : ", currentMatrix.details.DNAmatchList[i] );
				currentMatrix.details.DNAmatchList.splice(i, 1);
				currentMatrix.details.numDNAmatches--;
				matrixStatus.numDNAmatches--;
				break;
			}
		} 

	}

	await retrieveFromSQL("removeDNAmatch", ["ID=" + currentMatrix.matrixID, "ID1=" + testerNums[0] , "ID2=" + testerNums[1] , "dmTestType=" + testParts[1], "dmTestTag=" + testParts[2] ]);
	updateButtonBarIconsAndCounters("toggleMode9");
	// 11x19_auDNA_2|1'}
	// '11x19_mtDNA_7|9'

	// NEED to ReMOVE from LOCAL DATA
	// NEED TO create remoVeDNAmatch function to remove from DB



}



function getThisPairsMatchesInfo( p1, p2, align, valign = 0, showQMarkForNonMatches = true, useRed = false, overRideY = null, doRotate = false) {
    let returnObj = {isMatch:false , lineWidth:1, theMatches:{}, matchText:"", matchSVG:""};

    // console.log("getThisPairsMatchesInfo:", {p1}, {p2});
    if (!currentMatrix.testerCrossReference[ p1 ] || !currentMatrix.testerCrossReference[ p2 ]) {
      console.log("OOPS!");
      return returnObj;
    }

    let tester1ID = currentMatrix.testerCrossReference[ p1 ].ID;
    let tester2ID = currentMatrix.testerCrossReference[ p2 ].ID;

    if (1.0 * tester1ID > 1.0 * tester2ID) {
      let tmp = tester2ID;
      tester2ID = tester1ID;
      tester1ID = tmp;  
    }
    let matrixIndex = tester1ID + "x" + tester2ID;
    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];
    if (thisPairsMatches) {
        let theMatchText = "";

        if ( thisPairsMatches.auDNAnum > 0 || thisPairsMatches.mtDNAnum > 0 || thisPairsMatches.yDNAnum > 0) {
          returnObj.isMatch = true;
          returnObj.lineWidth = 3;

          if ( thisPairsMatches.auDNAnum > 0 ) {
            theMatchText += getFirstAmount(thisPairsMatches.auTests);
          }
          if ( thisPairsMatches.mtDNAnum > 0 ) {
            if (theMatchText > "") {theMatchText += " / ";}
            theMatchText += getFirstAmount(thisPairsMatches.mtTests);
          }
          if ( thisPairsMatches.yDNAnum > 0 ) {
            if (theMatchText > "") {theMatchText += " / ";}
            theMatchText += getFirstAmount(thisPairsMatches.yTests);
          }
        }

        if (theMatchText == "" && showQMarkForNonMatches == false) {
          // do nothing - no match SVG to send back
        } else {
          let textColour = "blue";
          if (useRed === true) {
            textColour = "red";
          } else if (useRed === false) {
            textColour = "blue";
          } else if (useRed > "") {
            textColour = useRed;
          }

          if (theMatchText == "") {
            theMatchText = "?";
            textColour = "lightgray";
          }
          returnObj.matchText = theMatchText;

          let theX = 0;
          let theX2 = 0;
          let theY = 0;
          let personWidth = 100;
          let textAlign = "left";

          if (align == "centre") {
            theX = (personPositions[p1].x + personPositions[p2].x) /2 - personWidth/2;
            theY = personPositions[p1].y;
            textAlign = "center";
            if (overRideY != null) {
              theY = overRideY;
            }
          } else {
            theX = personPositions[p1].x + align + 2;
            theX2 = personPositions[p2].x  - theMatchText.length * 10;
            theY = personPositions[p1].y + valign;
            if (overRideY != null) {
              theY = overRideY;
            }
          }

          let objectWidth = personWidth;
          let rotateText = "";
          if (doRotate == true) {
            rotateText = "transform:rotate(-90deg);";
            theX -= 40;
            objectWidth += 30;
          }

          let theMatchSVG = `<g class="person ancestor" transform="translate(` + theX + "," + theY + `)"><foreignObject id="matchObjFor`+ matrixIndex +`" width="` + objectWidth + `" height="20" x="0" y="-18" style="overflow: visible; "><div>
              <div onclick='showMatchesPopup("` + matrixIndex + `");'  class="box staticPosition" style=" text-align:` + textAlign + `;` + rotateText + ` border:0; cursor:pointer; padding: 0px; border:none; " title="Click to show/hide Match Pop-up">
              <text id="matchInfoTextFor`+ matrixIndex +`" class="name fontArial" style="font-size: 14px; color:` + textColour + `; background-color:#fbf4ea; ">` + theMatchText + `</text>
              </div>
              </div></foreignObject></g>`;

          let theOtherMatchSVG = `<g class="person ancestor" transform="translate(` + theX2 + "," + theY + `)"><foreignObject id="matchObj2For`+ matrixIndex +`" width="` + objectWidth + `" height="20" x="0" y="-18" style="overflow: visible; "><div>
              <div onclick='showMatchesPopup("` + matrixIndex + `");'  class="box staticPosition" style=" text-align:` + textAlign + `;` + rotateText + ` border:0; cursor:pointer; padding: 0px; border:none; " title="Click to show/hide Match Pop-up">
              <text id="matchInfoText2For`+ matrixIndex +`" class="name fontArial" style="font-size: 14px; color:` + textColour + `; background-color:#fbf4ea; ">` + theMatchText + `</text>
              </div>
              </div></foreignObject></g>`;

              // bgcolour with 50% fade = faebd780

          returnObj.matchSVG = theMatchSVG;
          returnObj.match2SVG = theOtherMatchSVG;
        

        }
        returnObj.theMatches = thisPairsMatches;
    }
    // console.log({returnObj});
    return returnObj;
}


function listThisPairsMatches( matrixIndex) {
    let listHTML = "";
    
    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];
    
    if (thisPairsMatches) {
    	console.log({thisPairsMatches});
        let theMatchText = "";

        if ( thisPairsMatches.auDNAnum > 0 || thisPairsMatches.mtDNAnum > 0 || thisPairsMatches.yDNAnum > 0) {
    
          if ( thisPairsMatches.auDNAnum > 0 ) {
            listHTML += "<B>Autosomal DNA match" + (thisPairsMatches.auDNAnum == 1 ? "" : "es") + "</B><BR>";
            for (testNum in thisPairsMatches.auTests) {
              let testDetails = thisPairsMatches.auTests[testNum];
              let testName = appDNAtestTypesByIDtag[testNum];
              listHTML += testName.name + " : " + testDetails.Amount + (testDetails.Info > "" ? ", ":"") + testDetails.Info + (testDetails.Notes > "" ? "; <I>" + testDetails.Notes + "</>" : "") + "</I><BR/>";
            }
            listHTML += "<BR/>";
            
          }
          if ( thisPairsMatches.mtDNAnum > 0 ) {
            listHTML += "<B>Mitochondrial DNA match" + (thisPairsMatches.mtDNAnum == 1 ? "" : "es") + "</B><BR>";
            for (testNum in thisPairsMatches.mtTests) {
              let testDetails = thisPairsMatches.mtTests[testNum];
              let testName = appDNAtestTypesByIDtag[testNum];
              listHTML += testName.name + " : " + testDetails.Amount + (testDetails.Info > "" ? ", ":"") + testDetails.Info + (testDetails.Notes > "" ? "; <I>" + testDetails.Notes + "</>" : "") + "</I><BR/>";
            }
            listHTML += "<BR/>";
          }
          if ( thisPairsMatches.yDNAnum > 0 ) {
            console.log({thisPairsMatches});
            listHTML += "<B>Y DNA match" + (thisPairsMatches.yDNAnum == 1 ? "" : "es") + "</B><BR>";
            for (testNum in thisPairsMatches.yTests) {
              let testDetails = thisPairsMatches.yTests[testNum];
              let testName = appDNAtestTypesByIDtag[testNum];
              listHTML += testName.name + " : " + testDetails.Amount + (testDetails.Info > "" ? ", ":"") + testDetails.Info + (testDetails.Notes > "" ? "; <I>" + testDetails.Notes + "</>" : "") + "</I><BR/>";
            }
            listHTML += "<BR/>";
          }
        }
 

        }

        
    return listHTML;
}
