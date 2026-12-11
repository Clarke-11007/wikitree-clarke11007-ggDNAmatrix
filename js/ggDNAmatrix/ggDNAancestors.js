//ggDNAancestors

// This file should contain all the functions needed to manage the Shared Ancestors aspect of the GG DNA Matrix projects

// WHEN a Shared Ancestor is added to / removed from the Matrix, there are 3 places that should be updated:
//		* currentMatrix.details.ancestorList  (Array)
//			--> updated by adding (push) or removing (splice) an extry to the Array

//		* currentMatrix.ancestorCrossReference  (Array)
//			--> updated by call to function: updateAncestorsCrossReference();

//		* currentMatrix.details.testerList[t]['ancestorMatches']  
//			--> updated by call to function: updateLinksToSharedAncestors();

function updateLinksToSharedAncestors(testerNum = -1, ancNum = -1) {
  let TstartNum = testerNum;
  let TendNum = testerNum + 1;
  let AstartNum = ancNum;
  let AendNum = ancNum + 1;

  if (testerNum == -1 && ancNum == -1 && currentMatrix.calculatedTesterAncestorMatches == true) {
    // return;
  } else if (testerNum == -1 && ancNum == -1 ) {
    currentMatrix.calculatedTesterAncestorMatches = true;
  }

  if (testerNum == -1) {
      TstartNum = 0;
      TendNum = currentMatrix.details.testerList.length ;
  }

  if (ancNum == -1) {
      AstartNum = 0;
      AendNum = currentMatrix.details.ancestorList.length ;
  }


  // RESET COUNTERS
  for (var t = TstartNum; t < TendNum; t++) {
    for (var a = AstartNum; a < AendNum; a++) {
      currentMatrix.details.testerList[t]['ancestorMatches'] = [];
      currentMatrix.details.testerList[t]['ancestorMatchesNum'] = 0;
      currentMatrix.details.ancestorList[a]['testerMatches'] = [];
      currentMatrix.details.ancestorList[a]['testerMatchesNum'] = 0;
    }
  }

  // BIG DOUBLE LOOP TO TEST ALL TESTERS AND ANCESTORS MATCHES
  for (var t = TstartNum; t < TendNum; t++) {
    if (!testerAhnentafels[t]) {
      // console.log("NO AHNENTAFEL for Tester # ",t);
      continue;
    }
    for (var a = AstartNum; a < AendNum; a++) {
      
      currentMatrix.details.ancestorList[a]['testerMatches'][t] = [];
      currentMatrix.details.testerList[t]['ancestorMatches'][a] = [];
      
      let ancWTNum = currentMatrix.details.ancestorList[a].ancestorWTNum;

      if (currentMatrix.details.ancestorList[a].ancestorType == "O") {
        console.log("Not a WikiTree Ancestor - ancestor # ", a);
        ancWTNum = "A" + currentMatrix.details.ancestorList[a].ancestorID;
        currentMatrix.details.ancestorList[a].ancestorWTNum = ancWTNum;
      } else {
        ancWTNum = 1.0 * ancWTNum;
      }
        console.log("Finding Links between Tester # ", t, " and Ancestor # ", a, ancWTNum);

        let thisIndex = -1;
        let lastIndex = 2;
        let addToCount = 0;
        while (testerAhnentafels[t].indexOf(ancWTNum, lastIndex) > -1) {
          thisIndex = testerAhnentafels[t].indexOf(ancWTNum, lastIndex);
          // console.log("FOUND LINK AT AHNENTAFEL # ", thisIndex);
          let matchObject = {tester:t, ancestor:a, ahnNum:thisIndex};
          currentMatrix.details.ancestorList[a]['testerMatches'][t].push(thisIndex);
          currentMatrix.details.testerList[t]['ancestorMatches'][a].push(thisIndex);
          
          lastIndex = thisIndex + 1;
          addToCount = 1;
        }
        currentMatrix.details.ancestorList[a]['testerMatchesNum'] += addToCount;
        currentMatrix.details.testerList[t]['ancestorMatchesNum'] += addToCount;


      }
  }
}

// This function will update the currentMatrix.ancestorCrossReference object
// The currentMatrix.ancestorCrossReference object allows multiple ways to find a Shared Ancestor record, depending on which piece of info you have
// index (i), WikiTree ID or WikiTree Number
function updateAncestorsCrossReference(){
  currentMatrix.ancestorCrossReference = {};
  for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
    let thisAncestor = currentMatrix.details.ancestorList[i];
    currentMatrix.ancestorCrossReference[ thisAncestor.ancestorID ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
    if (thisAncestor.ancestorWTID  > "" && thisAncestor.ancestorWTID != "none") {
      currentMatrix.ancestorCrossReference[ thisAncestor.ancestorWTID ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
      currentMatrix.ancestorCrossReference[ thisAncestor.ancestorWTNum ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
    } 
  }
}

function removeAncestor(testerValue = -1) {
  console.log("removeAncestor:",testerValue	, (testerValue == ""));
  if (testerValue == -1){
    testerValue = document.getElementById("removeAncestorSELECT").value;
  }

  if (testerValue === "") {
    showWarningMessage("You need to choose a <B>Shared Ancestor to REMOVE</B> from the drop-down list.");
    return;
  } else {
  	testerValue = 1.0 * testerValue;
    showWarningMessage("");
  }

  let testerName = ""; 

  if (testerValue > -1) {
      testerName = currentMatrix.details.ancestorList[testerValue].ancestorName;    
  }

  console.log ({testerValue},{testerName});


   let contentHTML = "<H2>Are you SURE you want to Remove this Shared Ancestor ?</H2>" +         
      "<H4><B>ARE YOU SURE you want to remove "+ testerName.toUpperCase() +" ?</B></H4>"   +
        "<P>This will:<UL><LI>Remove "+ testerName + " from the list of Shared Ancestors in this Genetic Genealogy DNA Matrix</LI><LI>You will no longer be able to generate reports of descendants from "+ testerName + " in this app</LI><LI>If "+ testerName + " is a direct ancestor of any of the current DNA Testers, they will still appear in Full Pedigree charts</LI></UL></P>"   +
        "<P align=center><button onclick='removeAncestorNow("+ testerValue + ");'>YES - Please Remove this Shared Ancestor - "+ testerName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;
}
    

function removeAncestorNow(ancNum) {
  let ancName = currentMatrix.details.ancestorList[ancNum].ancestorName;

  showWarningMessage("");
   let contentHTML = "<H2>Are you REALLY REALLY SURE you want to Remove this Shared Ancestor ?</H2>" +         
    "<H4><B>ARE YOU REALLY SURE you want to remove "+ ancName.toUpperCase() +" ?</B></H4>"   +
        "<BR/><BR/><BR/><P align=center><button onclick='removeAncestorRightNow(" + ancNum + ");'>YES - I'm DEFINITELY Sure - Please Remove this Shared Ancestor - "+ ancName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - I changed my mind! Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;    
}


async function removeAncestorRightNow(ancNum) {
  matrixStatus.numAncestors--;
  returnHome() ;
  showWarningMessage("Shared Ancestor removed from this GG DNA Matrix.", 'darkgreen', 'white');
  let ancestorIDtoRemove = currentMatrix.details.ancestorList[ancNum].ancestorID;

  // UPDATE INTERNAL VARIABLES
	//		* currentMatrix.details.ancestorList  (Array)
	currentMatrix.details.ancestorList.splice(ancNum,1);

	//		* currentMatrix.ancestorCrossReference  (Array)
	updateAncestorsCrossReference();

	//		* currentMatrix.details.testerList[t]['ancestorMatches']  
	updateLinksToSharedAncestors();


  // UPDATE DATABASE DETAILS
  await retrieveFromSQL("removeSharedAncestor", ["ID=" + ancestorIDtoRemove ]);
  getMatrixDetailsAndUpdate( currentMatrix.matrixID );
}


function addAncestor() {
  // matrixStatus.numAncestors++;
  // updateButtonBarIconsAndCounters("toggleMode5") ;
}

function editAncestor( ancNum) {
  console.log("editAncestor", {ancNum});
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancNum];
  console.log({ancRec});
  console.log({ancPeep});

  let theBirthDate = extractFromBioString(ancRec.ancestorBio, "BirthDate");
  let theBirthDateDecade = extractFromBioString(ancRec.ancestorBio, "BirthDateDecade");
  let theBirthLocation = extractFromBioString(ancRec.ancestorBio, "BirthLocation");

  let thisBirthDate = theBirthDate > "" ? theBirthDate : theBirthDateDecade;

  let theDeathDate = extractFromBioString(ancRec.ancestorBio, "DeathDate");
  let theDeathDateDecade = extractFromBioString(ancRec.ancestorBio, "DeathDateDecade");
  let theDeathLocation = extractFromBioString(ancRec.ancestorBio, "DeathLocation");

  let thisDeathDate = theDeathDate > "" ? theDeathDate : theDeathDateDecade;

   // let contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose an existing Shared Ancestor to EDIT</H2></TH></TR>" + 
        // "<TR><TH colspan=2 align=center><SELECT><option value=''>Click here to choose Shared Ancestor to Edit ...... <option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo </SELECT></TH></TR>" + 
        // "<TR><TH colspan=2 align=center><button onclick='removeDNAAncestorNow();'>Edit Shared Ancestor</button></TH></TR>" + 
        // "</TABLE>";
  contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2 id=AddSharedAncestorTableTopH2>Edit information for Shared Ancestor</H2></TH></TR>" ;

  if (ancRec.ancestorType == "W") {
      contentHTML +=  "<TR class=WikiTreeMemberRow><TH>WikiTree ID:</TH><TD>"+ "<A target=_blank href=\"https://www.wikitree.com/wiki/"+ ancRec.ancestorWTID + "\">" + ancRec.ancestorWTID + "</TD></TR>" ;
  } else {
    contentHTML +=  "<TR class=WikiTreeMemberRow><TH>WikiTree ID:</TH><TD> n/a </TD></TR>";
  }


    contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Full Name:</TH><TD><input id=EditAncFullName type=text size=50 value=\"" + ancRec.ancestorName +"\"></TD></TR>" +
          "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Last Name at Birth:</TH><TD><input id=EditAncLNAB type=text size=50 value=\"" + ancRec.ancestorLNAB +"\"></TD></TR>" ;

            contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Birth Date:</TH><TD> <input id=EditAncBirthDate type=text size=50 value=\""  + thisBirthDate + "\"></TD></TR>" +
              "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Birth Location:</TH><TD> <input id=EditAncBirthLocation type=text size=50 value=\""  + theBirthLocation + "\"></TD></TR>" ;

    if (ancRec.ancestorIsLiving == "0"){
        
      contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Death Date:</TH><TD> <input id=EditAncDeathDate type=text size=50 value=\""  + thisDeathDate + "\"></TD></TR>" +
        "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Death Location:</TH><TD> <input id=EditAncDeathLocation type=text size=50 value=\""  + theDeathLocation + "\"></TD></TR>" ;
    }


         // "<TR id=TesterTypeRadioBtnTR><TH colspan=2 align=center><labelled l><input onclick='toggleNewTesterRows(true);' type=radio name=TesterType id=IsWikiTreeMember value=W checked>WIKITREE PROFILE</label><label> <input onclick='toggleNewTesterRows(false);' type=radio name=TesterType id=IsNonMember value=O>Not on WIKITREE</label></TH></TR>" + 
        // "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        


  contentHTML +=  "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Gender:</TH><TD><input type=radio name=OtherGender id=OtherGenderMale value=Male " + (ancRec.ancestorGender == "Male" ? "checked":"") + " >Male <input type=radio name=OtherGender id=OtherGenderFemale value=Female " + (ancRec.ancestorGender == "Female" ? "checked":"") + ">Female</TD></TR>" +
        "<TR  style='display:revert;' class=NOTonWTreeRow><TH>Living:</TH><TD><input type=radio name=OtherLiving id=IsOtherLiving value=W " + (ancRec.ancestorIsLiving == "1" ? "checked":"") + ">YES - still living <input type=radio name=OtherLiving id=IsOtherDead value=O " + (ancRec.ancestorIsLiving == "0" ? "checked":"") + ">NO - ancestor is now deceased</TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;</TH></TR>" + 
        "<TR id=addAncestorTR><TH colspan=2 align=center><button onclick='updateSharedAncestor("+ancNum+");'>Update Shared Ancestor</button></TH></TR>" + 
        "<TR><TH colspan=2 align=center><HR></TH></TR>" + 
        "<TR id=addAncestorTR><TH colspan=2 align=center><button class='small bkgdDarkRed' onclick='addGatewayDescendant("+ancNum+");'>Add/Edit Gateway Descendant</button></TH></TR>" + 
        "<TR  style='display:revert;' id=AddSharedAncestorUpdateInfoTR><TH  id=AddSharedAncestorUpdateInfoTH colspan=2 align=center></TH></TR>" ;

  contentHTML +=       
        // "<TR><TH>DNA Test # 1:</TH><TD><input type=text size=50></TD></TR>" +
        "<TR><TH colspan=2 align=center>&nbsp;<BR>&nbsp;<HR><BR></TH></TR>" + 
        "<TR id=AddAnotherViewAllTR2  style='display:revert;'><TH colspan=2 align=center><button class='small bkgdDarkBlue' onclick='showListAncestors();'>View All Shared Ancestors</button></TH></TR>" +
        "</TABLE>";

    document.getElementById("theBlobTable").innerHTML = contentHTML;
    document.getElementById("ggDNAmatrixExplainerH1").innerText = "Update Shared Ancestor";
}

function addGatewayDescendant( ancNum ) {
  updateLinksToSharedAncestors();
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancID = currentMatrix.ancestorCrossReference[ancNum].ID;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancNum];
  console.log({ancRec});
  console.log({ancPeep});

  let addGatewayFunction = "addGatewayDescendantToAncestor";
  if (ancRec.ancestorType != "O"){
    addGatewayFunction = "addGatewayDescendantToWikiTreeAncestor";
  }

  let contentHTML = "";
  let ancestorFullName = "";

  if (ancRec.ancestorType == "O"){
    ancestorFullName =   ancRec.ancestorName  ;
  } else {
    ancestorFullName =    ancPeep.RealName + " " + ancPeep.LastNameAtBirth ;
  }

  contentHTML =  "<TR><TD><h2>Add Gateway Descendant for " + ancestorFullName  + "</h2></TD></TR>";

  let uniqueKids = [];
  let uniqueGrandKids = [];
  let addEditBtn = "";// "<A onclick=editThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";

  for (var i = 0; i < ancRec.testerMatches.length; i++) {
    if (ancRec.testerMatches[i].length > 0) {
      for (var j = 0; j < ancRec.testerMatches[i].length; j++) {
        let childAhnNum = Math.floor(ancRec.testerMatches[i][j]  / 2);
        let childName = "";
        let grandchildAhnNum = Math.floor(childAhnNum  / 2);
        let grandchildName = "";

        if (testerAhnentafels[i][childAhnNum] > "" && thePeopleList[ testerAhnentafels[i][childAhnNum] ]) {
            if (uniqueKids.indexOf(testerAhnentafels[i][childAhnNum]) == -1) {
              uniqueKids.push( testerAhnentafels[i][childAhnNum] );
              uniqueGrandKids.push ([]);
            }
            childName = thePeopleList[ testerAhnentafels[i][childAhnNum] ].RealName + " " + thePeopleList[ testerAhnentafels[i][childAhnNum] ].LastNameAtBirth;

            let whichKid = uniqueKids.indexOf(testerAhnentafels[i][childAhnNum]);


            if (testerAhnentafels[i][grandchildAhnNum] > "" && thePeopleList[ testerAhnentafels[i][grandchildAhnNum] ]) {
              if (uniqueGrandKids[whichKid].indexOf(testerAhnentafels[i][grandchildAhnNum]) == -1) {
                uniqueGrandKids[whichKid].push( testerAhnentafels[i][grandchildAhnNum] );
                
              }
              grandchildName = thePeopleList[ testerAhnentafels[i][grandchildAhnNum] ].RealName + " " + thePeopleList[ testerAhnentafels[i][grandchildAhnNum] ].LastNameAtBirth;
            }



        }
        console.log("Found a child at Ahnentafel # ", ancRec.testerMatches[i][j] , childName,grandchildName);
      }
    }
  }

  console.log({uniqueKids} ,{uniqueGrandKids});
  let numCols = uniqueKids.length + 3;

  let tableHTML = "<TABLE border=2 align=center><TR><TD bgcolor=orange align=center colspan=" + numCols + "><B>" + ancestorFullName + "</B></TD></TR>";
  tableHTML += "<TR>";
  for (var i = 0; i < uniqueKids.length; i++) {
    // uniqueKids[i]
    tableHTML += "<TD id=AncestorLookingForGatewayTD" + i + "  bgcolor=" + (i%2==0 ? "lightgreen" : "lightgoldenrodyellow") + " align=center>" + thePeopleList[ uniqueKids[i] ].RealName + " " + thePeopleList[ uniqueKids[i] ].LastNameAtBirth ;
    addEditBtn = "";
    let revAhnNum = isDescendantGatewayPeep(ancID, uniqueKids[i]);
    if (revAhnNum > -1) {
        addEditBtn =  "<A onclick=editGatewayDescendant('" + uniqueKids[i] +  "'," + ancNum +  "," + uniqueKids.length +  "," + i +  "," + revAhnNum + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";
        tableHTML += addEditBtn;
    }

      tableHTML += "<BR><TABLE align=center border=1><TR> ";
    if (uniqueGrandKids[i].length > 0) {
      for (var j = 0; j < uniqueGrandKids[i].length; j++) {
          addEditBtn = "";
          let revAhnNum = isDescendantGatewayPeep(ancID, uniqueGrandKids[i][j]);
          if (revAhnNum > -1) {
              addEditBtn =  "<A onclick=editGatewayDescendant('" + uniqueGrandKids[i][j] +  "'," + ancNum +  "," + uniqueKids.length +  "," + i +  "," + revAhnNum + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";
          }
          tableHTML += "<TD align=center>" + thePeopleList[ uniqueGrandKids[i][j] ].RealName + " " + thePeopleList[ uniqueGrandKids[i][j] ].LastNameAtBirth + addEditBtn + "</TD>";
      }

    }
      tableHTML += "<td align=center><button onclick='" + addGatewayFunction + "(" + ancNum +  "," + uniqueKids.length +  "," + i +  "," + (ancRec.ancestorGender == "Male" ? (thePeopleList[ uniqueKids[i] ].Gender == "Male" ? 4 : 5) : (thePeopleList[ uniqueKids[i] ].Gender == "Male" ? 6 : 7) ) + ");' class=tiny>+ Gateway GrandChild</button></td>";
      tableHTML += "</TR></TABLE>";
        

   tableHTML += "</td>";
  }


  if (ancRec.ancestorType == "O"){
    tableHTML += "<td id=AncestorLookingForGatewayTD" + (uniqueKids.length) + " bgcolor=salmon align=center><button onclick='" + addGatewayFunction + "(" + ancNum +  "," + uniqueKids.length + "," + uniqueKids.length +  "," + (ancRec.ancestorGender == "Male" ? 2 : 3) + ");' class=small>+ Gateway Child</button></td>";
  }
  tableHTML += "<td id=AncestorLookingForGatewayTD" + (uniqueKids.length + 1) + " bgcolor=lightblue align=center>SON<BR><button onclick='" + addGatewayFunction + "(" + ancNum +  "," + uniqueKids.length + "," + (uniqueKids.length + 1) +  "," + (ancRec.ancestorGender == "Male" ? 4 : 5) + ");' class=small>+ Gateway GrandChild</button></td>";
  tableHTML += "<td id=AncestorLookingForGatewayTD" + (uniqueKids.length + 2) + " bgcolor=lightpink align=center>DAUGHTER<BR><button onclick='" + addGatewayFunction + "(" + ancNum +  "," + uniqueKids.length + "," + (uniqueKids.length + 2) +  "," + (ancRec.ancestorGender == "Male" ? 6 : 7) + ");' class=small>+ Gateway GrandChild</button></td>";
  
  tableHTML += "</TR>";
  tableHTML += "</TABLE>";

  console.log({tableHTML});

   contentHTML += "<TR><TD>" + tableHTML + "</TD></TR>";
   contentHTML += "<TR><TD align=center id=GatewayDescendantTD>&nbsp;</TD></TR>";
   
  document.getElementById("theBlobTable").innerHTML = contentHTML ;

}

function isDescendantGatewayPeep(ancID, WTNum) {
  console.log("Looking for AncestorMatch between ", {ancID}, {WTNum});
  for (var i = 0; i < currentMatrix.details.ancestorMatchList.length; i++) {
    if (WTNum == currentMatrix.details.ancestorMatchList[i].amDescendantWTNum && ancID == currentMatrix.details.ancestorMatchList[i].amAncestorID ) {
      return currentMatrix.details.ancestorMatchList[i].amAhnenNum;
    }
  }
  return -1;
}

function editGatewayDescendant(descWTNum, ancNum, maxKids, TDnum, antiAhnNum) {
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancRec.ancestorWTNum];
  let descPeep = thePeopleList[descWTNum];
  console.log({ancRec});
  console.log({ancPeep});
  console.log({descPeep});

  for (var i = 0; i < maxKids; i++) {    
    document.getElementById("AncestorLookingForGatewayTD" + i).style.backgroundColor = (i%2==0 ? "lightgreen" : "lightgoldenrodyellow");
  }
  if (document.getElementById("AncestorLookingForGatewayTD" + maxKids)) {
    document.getElementById("AncestorLookingForGatewayTD" + maxKids).style.backgroundColor = "salmon";
  }
  document.getElementById("AncestorLookingForGatewayTD" + (maxKids + 1)).style.backgroundColor = "lightblue";
  document.getElementById("AncestorLookingForGatewayTD" + (maxKids + 2)).style.backgroundColor = "lightpink";

  document.getElementById("AncestorLookingForGatewayTD" + TDnum).style.backgroundColor = "yellow";

  let contentHTML = "";
  let ancestorFullName = "";

  if (ancRec.ancestorType == "O"){
    ancestorFullName =   ancRec.ancestorName  ;
  } else {
    ancestorFullName =    ancPeep.RealName + " " + ancPeep.LastNameAtBirth ;
  }

  let relToAnc = "child";
  if (antiAhnNum > 3) {
    relToAnc = "grandchild";
  }

  let DIVhtml = "<B>UPDATE or REMOVE the WIKITREE ID </B><I>(e.g. Clarke=11007)</I> <B> for the<BR>" + relToAnc + " of " + ancestorFullName + "</B><BR/><BR/>";
  DIVhtml += "<input id=updateDescendantWTID onchange=updateDescendantButtonText(); type=text id=gatewayDescendantWTID value=\"" + descPeep.Name + "\"><input type=hidden id=newDescendantAhnenNum4Ancestor value="+ antiAhnNum+"><input type=hidden id=ancNum value="+ ancNum+"><BR/> ";
  DIVhtml += "<DIV id=gatewayDescendantWarningDIV></DIV><BR>";
  DIVhtml += "<BR><button id=updateDescendantBUTTON onclick=updateGatewayDescendantNow("+descWTNum+");>UPDATE Gateway " + relToAnc + " now!</button>";
  document.getElementById("GatewayDescendantTD").innerHTML = DIVhtml;

}

function updateDescendantButtonText() {
  let relToAnc = "child";
  if (document.getElementById("newDescendantAhnenNum4Ancestor").value > 3) {
    relToAnc = "grandchild";
  }
  let verb = "UPDATE";
  if (document.getElementById("updateDescendantWTID").value == "") {
    verb = "REMOVE";
  }
  document.getElementById("updateDescendantBUTTON").innerText = verb + " Gateway " + relToAnc + " now!";
}

async function updateGatewayDescendantNow(descWTNum) {
  let ahnNum = document.getElementById("newDescendantAhnenNum4Ancestor").value;
  let WTID = document.getElementById("updateDescendantWTID").value;
  let ancNum = document.getElementById("ancNum").value;
  let ancID = currentMatrix.ancestorCrossReference[ancNum].ID;
  let theAncestor = currentMatrix.details.ancestorList[ currentMatrix.ancestorCrossReference[ancNum].i ];
  let descPeep = thePeopleList[descWTNum];

  console.log("Ready to updateGatewayDescendantNow for ",WTID, " at #",ahnNum, "from Ancestor", {ancID}, theAncestor.ancestorWTNum,theAncestor.ancestorName);
  if (WTID == "") {
    console.log("REMOVE / OFF WITH 'ER 'EAD !",descPeep.RealName,descPeep.LastNameAtBirth);
    if (ahnNum == 2 || ahnNum == 4 || ahnNum == 5 ) {
      // remove connection to Father of GatewayDescendant
      descPeep.Father = 0;

      // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant
      for (var i = 0; i < testerAhnentafels.length; i++) {
        if (testerAhnentafels[i].indexOf(descWTNum) > -1) {
          let ii = testerAhnentafels[i].indexOf(descWTNum);
          testerAhnentafels[i][ 2 * ii] = -1;
          testerAhnentafels[i][ 4 * ii] = -1;
          testerAhnentafels[i][ 4 * ii + 1] = -1;
        }
      }

      // need to remove tester < - > ancestors links ???  - if it is ONLY through this Gateway descendant

    } else if (ahnNum == 3 || ahnNum == 6 || ahnNum == 7 ) {
      // remove connection to Mother of GatewayDescendant
      descPeep.Mother = 0;
      // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant
      for (var i = 0; i < testerAhnentafels.length; i++) {
        if (testerAhnentafels[i].indexOf(descWTNum) > -1) {
          let ii = testerAhnentafels[i].indexOf(descWTNum);
          testerAhnentafels[i][ 2 * ii + 1] = -1;
          testerAhnentafels[i][ 4 * ii + 2] = -1;
          testerAhnentafels[i][ 4 * ii + 3] = -1;
        }
      }
      
    } else {
      // remove connection to both parents ... just to be sure we've covered all bases
      descPeep.Father = 0;
      descPeep.Mother = 0;
      // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant
      for (var i = 0; i < testerAhnentafels.length; i++) {
        if (testerAhnentafels[i].indexOf(descWTNum) > -1) {
          let ii = testerAhnentafels[i].indexOf(descWTNum);
          testerAhnentafels[i][ 2 * ii] = -1;
          testerAhnentafels[i][ 2 * ii + 1] = -1;
          testerAhnentafels[i][ 4 * ii] = -1;
          testerAhnentafels[i][ 4 * ii + 2] = -1;
          testerAhnentafels[i][ 4 * ii + 3] = -1;
          testerAhnentafels[i][ 4 * ii + 1] = -1;
        }
      }
    }

    
    updateLinksToSharedAncestors();
    // Update the GGDNA Master DATABASE
  
    await retrieveFromSQL("removeAncestorMatch", ["mID=" + currentMatrix.matrixID, "aID=" + ancID,  "WTNum=" + descWTNum,  "ahnNum=" + ahnNum]);

    updateTesterAhnentafelsWithSharedAncestorMatches();

    // Return to list of Ancestors - OR - All Connections from Shared Ancestors to DNA Testers
    toggleMode("toggleMode7");

    // 
  } else {
    console.log("REPLACE AWAY !");

    // await LOAD new person  - the Gateway Descendant, plus 3 levels of ancestors
    
    let theGatewayDescendantAncestors = await loadInfoFromWikiTree( 'getPeople', WTID,  'ancestors4gatewayDesc');
    console.log({theGatewayDescendantAncestors});


    let theDescendantWTNum = theGatewayDescendantAncestors[0].resultByKey[WTID].Id;
    console.log({theDescendantWTNum});

    if (theDescendantWTNum == null) {
      // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!

      document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
      document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: Could not find WikiTree profile :  " + WTID + "<BR><BR>Please try again.";

      return;
    }

    // SO ... it worked!  Hurray!

    console.log("New Perp = ", theGatewayDescendantAncestors[0].people[theDescendantWTNum]);

    // FIRST THING ... let's add the new Gateway Descendant, if they are not already in thePeopleList
    // ADD the people found to thePeopleList associative array
    for ( peep in theGatewayDescendantAncestors[0].people) {
      if (!thePeopleList[peep]) {
        thePeopleList[peep] = theGatewayDescendantAncestors[0].people[peep];
      }
    }

   

    
    // MAKE the NEW GATEWAY Descendant's Ahnentafel
    let gatewayAhnentafel = [0, theDescendantWTNum, thePeopleList[theDescendantWTNum].Father, thePeopleList[theDescendantWTNum].Mother];

    if (thePeopleList[theDescendantWTNum].Father > 0) {
      let dad = thePeopleList[thePeopleList[theDescendantWTNum].Father];
      gatewayAhnentafel[4] = dad.Father;
      gatewayAhnentafel[5] = dad.Mother;
    }
    if (thePeopleList[theDescendantWTNum].Mother > 0) {
      let mom = thePeopleList[thePeopleList[theDescendantWTNum].Mother];
      gatewayAhnentafel[6] = mom.Father;
      gatewayAhnentafel[7] = mom.Mother;
    }


    if (gatewayAhnentafel[ahnNum] && gatewayAhnentafel[ahnNum] > 0 ) {
      let gatewayName = thePeopleList[theDescendantWTNum].RealName + " " + thePeopleList[theDescendantWTNum].LastNameAtBirth;
      let gatewayAnc  = thePeopleList[gatewayAhnentafel[ahnNum]].RealName + " " + thePeopleList[gatewayAhnentafel[ahnNum]].LastNameAtBirth;
      let relationshipArray = ["void","self","Father","Mother","Paternal Grandfather","Paternal Grandmother","Maternal Grandfather","Maternal Grandmother"];
      let relationship = relationshipArray[ahnNum];
      document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
      document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: The Gateway Descendant chosen (" + gatewayName + ") already has a " + relationship + " on WikiTree : " + gatewayAnc  + ".<BR><BR>Please try again.";

      return;
    }

    // OK - so - the new person EXISTS ... and does not have an Ancestor in that place (ahnNum) already, so, we can FOR SURE go ahead and swap Gateway Descendants

     // NEXT ... REMOVE all traces of PREVIOUS PERSON's CONNECTION to the ANCESTOR
    if (ahnNum == 2 || ahnNum == 4 || ahnNum == 5 ) {
      // remove connection to Father of GatewayDescendant
      descPeep.Father = 0;

      // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant
      for (var i = 0; i < testerAhnentafels.length; i++) {
        if (testerAhnentafels[i].indexOf(descWTNum) > -1) {
          let ii = testerAhnentafels[i].indexOf(descWTNum);
          testerAhnentafels[i][ 2 * ii] = -1;
          testerAhnentafels[i][ 4 * ii] = -1;
          testerAhnentafels[i][ 4 * ii + 1] = -1;
        }
      }

      // need to remove tester < - > ancestors links ???  - if it is ONLY through this Gateway descendant

    } else if (ahnNum == 3 || ahnNum == 6 || ahnNum == 7 ) {
      // remove connection to Mother of GatewayDescendant
      descPeep.Mother = 0;
      // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant
      for (var i = 0; i < testerAhnentafels.length; i++) {
        if (testerAhnentafels[i].indexOf(descWTNum) > -1) {
          let ii = testerAhnentafels[i].indexOf(descWTNum);
          testerAhnentafels[i][ 2 * ii + 1] = -1;
          testerAhnentafels[i][ 4 * ii + 2] = -1;
          testerAhnentafels[i][ 4 * ii + 3] = -1;
        }
      }
      
    } else {
      // remove connection to both parents ... just to be sure we've covered all bases
      descPeep.Father = 0;
      descPeep.Mother = 0;
      // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant
      for (var i = 0; i < testerAhnentafels.length; i++) {
        if (testerAhnentafels[i].indexOf(descWTNum) > -1) {
          let ii = testerAhnentafels[i].indexOf(descWTNum);
          testerAhnentafels[i][ 2 * ii] = -1;
          testerAhnentafels[i][ 2 * ii + 1] = -1;
          testerAhnentafels[i][ 4 * ii] = -1;
          testerAhnentafels[i][ 4 * ii + 2] = -1;
          testerAhnentafels[i][ 4 * ii + 3] = -1;
          testerAhnentafels[i][ 4 * ii + 1] = -1;
        }
      }
    }
    // Update the GGDNA Master DATABASE - REMOVE the OLD
    await retrieveFromSQL("removeAncestorMatch", ["mID=" + currentMatrix.matrixID, "aID=" + ancNum,  "WTNum=" + descWTNum,  "ahnNum=" + ahnNum]);


    // AND ... IN WITH THE NEW ...

     // Connect Gateway Descendant to Non WikiTree Ancestor
    let prevAhnNum = ahnNum;
    let prevWTNum = "A" + ancNum;
    let thisAhnNum = Math.floor(ahnNum/2);
    let thisWTNum = "?";


    // CHECK TO SEE if Ancestor is IN FACT an actual WikiTree Ancestor (and this is a connection between two WikiTree profiles that aren't already connected - perhaps for a theoretical relationship view ?)
    let thisAncIndexID = currentMatrix.ancestorCrossReference[ancNum].i;
    let thisAncestorFromAncestorList = currentMatrix.details.ancestorList[thisAncIndexID];
    console.log("CHECK TO SEE inside Add Gateway NOW", "thisAncestorFromAncestorList.ancestorType = ", {thisAncIndexID} ,thisAncestorFromAncestorList.ancestorType, "thisAncestorFromAncestorList.ancestorWTNum" , thisAncestorFromAncestorList.ancestorWTNum);
    if (thisAncestorFromAncestorList.ancestorType == "W" && thisAncestorFromAncestorList.ancestorWTNum > 0) {
        prevWTNum = 1.0 * thisAncestorFromAncestorList.ancestorWTNum;
    }

    while (thisAhnNum >= 1) {
        
        if (gatewayAhnentafel[thisAhnNum] && gatewayAhnentafel[thisAhnNum] > 0) {
          // this person exists already in thePeopleList
          let thisPeep = thePeopleList[ gatewayAhnentafel[thisAhnNum] ];
          if (prevAhnNum % 2 == 0) {
              thisPeep["Father"] = prevWTNum;
          } else {
              thisPeep["Mother"] = prevWTNum;
          }
          thisWTNum = gatewayAhnentafel[thisAhnNum];
        } else {

          // this person does NOT exist in thePeopleList, so we must add a placeholder
          currentNegativeNumberCounter++;
          thisWTNum = "N" + currentNegativeNumberCounter;
          let thisGender = (thisAhnNum % 2 == 0 ? "Male":"Female");
          let privateAnc = {"Id":thisWTNum};
          privateAnc["RealName"] = "Unknown";
          privateAnc["LastNameAtBirth"] = thisGender;
          privateAnc["LastNameCurrent"] = thisGender;
          privateAnc["BirthNamePrivate"] = "Unknown " + thisGender;
          privateAnc["LongNamePrivate"] = "Unknown " + thisGender;
          privateAnc["ShortName"] = "Unknown " + thisGender;
          privateAnc["Mother"] = 0;
          privateAnc["Father"] = 0;

          if (prevAhnNum % 2 == 0) {
              privateAnc["Father"] = prevWTNum;
          } else {
              privateAnc["Mother"] = prevWTNum;
          }

          console.log({privateAnc},{thisAhnNum});

          thePeopleList[thisWTNum] = privateAnc;

        }

        prevAhnNum = thisAhnNum;
        prevWTNum = thisWTNum;          

        thisAhnNum = Math.floor(thisAhnNum/2);
    }



    // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant

    for (var i = 0; i < testerAhnentafels.length; i++) {
      if (testerAhnentafels[i].indexOf(theDescendantWTNum) > -1) {
        let p1 = testerAhnentafels[i][1];
        addToTesterAhnentafelArray(i,p1,1,p1,{} );
      }
    }


    // Re-Run the calculation of connecting Testers to Ancestors 
    updateLinksToSharedAncestors();

    // Add to ancestorMatch List (so will show up if you return to the Add/Edit Ancestor Gateway Descendants)
    currentMatrix.details.ancestorMatchList.push ({amDescendantWTNum:theDescendantWTNum} );

    // Update the GGDNA Master DATABASE
    
    await retrieveFromSQL("addAncestorMatch", ["mID=" + currentMatrix.matrixID, "aID=" + ancNum,  "WTNum=" + theDescendantWTNum, "WTID=" + WTID, "ahnNum=" + ahnNum]);
    updateTesterAhnentafelsWithSharedAncestorMatches();

    // Return to list of Ancestors - OR - All Connections from Shared Ancestors to DNA Testers
    toggleMode("toggleMode7");


  }
}


function addGatewayDescendantToWikiTreeAncestor(ancWTNum, maxKids, TDnum, antiAhnNum) {
  let ancI = currentMatrix.ancestorCrossReference[ancWTNum].i;
  let ancID = currentMatrix.ancestorCrossReference[ancWTNum].ID;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancWTNum];
  console.log({ancRec});
  console.log({ancPeep});

  for (var i = 0; i < maxKids; i++) {    
    document.getElementById("AncestorLookingForGatewayTD" + i).style.backgroundColor = (i%2==0 ? "lightgreen" : "lightgoldenrodyellow");
  }
  if (document.getElementById("AncestorLookingForGatewayTD" + maxKids)) {
    document.getElementById("AncestorLookingForGatewayTD" + maxKids).style.backgroundColor = "salmon";
  }
  document.getElementById("AncestorLookingForGatewayTD" + (maxKids + 1)).style.backgroundColor = "lightblue";
  document.getElementById("AncestorLookingForGatewayTD" + (maxKids + 2)).style.backgroundColor = "lightpink";

  document.getElementById("AncestorLookingForGatewayTD" + TDnum).style.backgroundColor = "yellow";

  let contentHTML = "";
  let ancestorFullName = "";

  if (ancRec.ancestorType == "O"){
    ancestorFullName =   ancRec.ancestorName  ;
  } else {
    ancestorFullName =    ancPeep.RealName + " " + ancPeep.LastNameAtBirth ;
  }

  let relToAnc = "child";
  if (antiAhnNum > 3) {
    relToAnc = "grandchild";
  }

  let DIVhtml = "<B>ENTER the WIKITREE ID </B><I>(e.g. Clarke=11007)</I> <B> for the<BR>" + relToAnc + " of " + ancestorFullName + "</B><BR/><BR/>";
  DIVhtml += "<input type=text id=gatewayDescendantWTID><input type=hidden id=newDescendantAhnenNum4Ancestor value="+ antiAhnNum+"><input type=hidden id=ancNum value="+ ancID+"><BR/> ";
  DIVhtml += "<DIV id=gatewayDescendantWarningDIV></DIV><BR>";
  DIVhtml += "<BR><button onclick=addGatewayDescendantNow();>Add Gateway " + relToAnc + " now!</button>";
  document.getElementById("GatewayDescendantTD").innerHTML = DIVhtml;

}

function addGatewayDescendantToAncestor(ancNum, maxKids, TDnum, antiAhnNum) {
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancNum];
  console.log({ancRec});
  console.log({ancPeep});

  for (var i = 0; i < maxKids; i++) {    
    document.getElementById("AncestorLookingForGatewayTD" + i).style.backgroundColor = (i%2==0 ? "lightgreen" : "lightgoldenrodyellow");
  }
  if (document.getElementById("AncestorLookingForGatewayTD" + maxKids)) {
    document.getElementById("AncestorLookingForGatewayTD" + maxKids).style.backgroundColor = "salmon";
  }
  document.getElementById("AncestorLookingForGatewayTD" + (maxKids + 1)).style.backgroundColor = "lightblue";
  document.getElementById("AncestorLookingForGatewayTD" + (maxKids + 2)).style.backgroundColor = "lightpink";

  document.getElementById("AncestorLookingForGatewayTD" + TDnum).style.backgroundColor = "yellow";

  let contentHTML = "";
  let ancestorFullName = "";

  if (ancRec.ancestorType == "O"){
    ancestorFullName =   ancRec.ancestorName  ;
  } else {
    ancestorFullName =    ancPeep.RealName + " " + ancPeep.LastNameAtBirth ;
  }

  let relToAnc = "child";
  if (antiAhnNum > 3) {
    relToAnc = "grandchild";
  }

  let DIVhtml = "<B>ENTER the WIKITREE ID </B><I>(e.g. Clarke=11007)</I> <B> for the<BR>" + relToAnc + " of " + ancestorFullName + "</B><BR/><BR/>";
  DIVhtml += "<input type=text id=gatewayDescendantWTID><input type=hidden id=newDescendantAhnenNum4Ancestor value="+ antiAhnNum+"><input type=hidden id=ancNum value="+ ancNum+"><BR/> ";
  DIVhtml += "<DIV id=gatewayDescendantWarningDIV></DIV><BR>";
  DIVhtml += "<BR><button onclick=addGatewayDescendantNow();>Add Gateway " + relToAnc + " now!</button>";
  document.getElementById("GatewayDescendantTD").innerHTML = DIVhtml;

}
        
async function addGatewayDescendantNow() {
  console.log("Ready to addGatewayDescendantNow !");

  // BASIC check for WikiTree ID entered
  if (document.getElementById("gatewayDescendantWTID").value == "" || document.getElementById("gatewayDescendantWTID").value.indexOf("-") == -1) {
    document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
    document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: You must enter a valid WikiTree ID.";
    return;
  }

  // await LOAD new person  - the Gateway Descendant, plus 3 levels of ancestors
  let theWTID = document.getElementById("gatewayDescendantWTID").value;
  let theGatewayDescendantAncestors = await loadInfoFromWikiTree( 'getPeople', theWTID,  'ancestors4gatewayDesc');
  console.log({theGatewayDescendantAncestors});


  let theDescendantWTNum = theGatewayDescendantAncestors[0].resultByKey[theWTID].Id;
  console.log({theDescendantWTNum});

  if (theDescendantWTNum == null) {
    // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!

    document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
    document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: Could not find WikiTree profile :  " + theWTID + "<BR><BR>Please try again.";

    return;
  }

  // ADD the people found to thePeopleList associative array
  for ( peep in theGatewayDescendantAncestors[0].people) {
    if (!thePeopleList[peep]) {
      thePeopleList[peep] = theGatewayDescendantAncestors[0].people[peep];
    }
  }

  console.log(thePeopleList[theDescendantWTNum])

  // update the connections between Gateway D and Ancestor (Mother / Father chain - adding new peeps if needed)
  let ahnNum = document.getElementById("newDescendantAhnenNum4Ancestor").value;
  console.log("HIDDEN",{ahnNum});

  let gatewayAhnentafel = [0, theDescendantWTNum, thePeopleList[theDescendantWTNum].Father, thePeopleList[theDescendantWTNum].Mother];

  if (thePeopleList[theDescendantWTNum].Father > 0) {
    let dad = thePeopleList[thePeopleList[theDescendantWTNum].Father];
    gatewayAhnentafel[4] = dad.Father;
    gatewayAhnentafel[5] = dad.Mother;
  }
  if (thePeopleList[theDescendantWTNum].Mother > 0) {
    let mom = thePeopleList[thePeopleList[theDescendantWTNum].Mother];
    gatewayAhnentafel[6] = mom.Father;
    gatewayAhnentafel[7] = mom.Mother;
  }


  if (gatewayAhnentafel[ahnNum] && gatewayAhnentafel[ahnNum] > 0 ) {
    let gatewayName = thePeopleList[theDescendantWTNum].RealName + " " + thePeopleList[theDescendantWTNum].LastNameAtBirth;
    let gatewayAnc  = thePeopleList[gatewayAhnentafel[ahnNum]].RealName + " " + thePeopleList[gatewayAhnentafel[ahnNum]].LastNameAtBirth;
    let relationshipArray = ["void","self","Father","Mother","Paternal Grandfather","Paternal Grandmother","Maternal Grandfather","Maternal Grandmother"];
    let relationship = relationshipArray[ahnNum];
    document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
    document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: The Gateway Descendant chosen (" + gatewayName + ") already has a " + relationship + " on WikiTree : " + gatewayAnc  + ".<BR><BR>Please try again.";

    return;
  }


  // Connect Gateway Descendant to Non WikiTree Ancestor
  let ancNum = document.getElementById("ancNum").value;
  let prevAhnNum = ahnNum;
  let prevWTNum = "A" + ancNum;
  let thisAhnNum = Math.floor(ahnNum/2);
  let thisWTNum = "?";


  // CHECK TO SEE if Ancestor is IN FACT an actual WikiTree Ancestor (and this is a connection between two WikiTree profiles that aren't already connected - perhaps for a theoretical relationship view ?)
  let thisAncIndexID = currentMatrix.ancestorCrossReference[ancNum].i;
  let thisAncestorFromAncestorList = currentMatrix.details.ancestorList[thisAncIndexID];
  if (thisAncestorFromAncestorList.ancestorType == "W" && thisAncestorFromAncestorList.ancestorWTNum > 0) {
      prevWTNum = 1.0 * thisAncestorFromAncestorList.ancestorWTNum;
  }

  while (thisAhnNum >= 1) {
      
      if (gatewayAhnentafel[thisAhnNum] && gatewayAhnentafel[thisAhnNum] > 0) {
        // this person exists already in thePeopleList
        let thisPeep = thePeopleList[ gatewayAhnentafel[thisAhnNum] ];
        if (prevAhnNum % 2 == 0) {
            thisPeep["Father"] = prevWTNum;
        } else {
            thisPeep["Mother"] = prevWTNum;
        }
        thisWTNum = gatewayAhnentafel[thisAhnNum];
      } else {

        // this person does NOT exist in thePeopleList, so we must add a placeholder
        currentNegativeNumberCounter++;
        thisWTNum = "N" + currentNegativeNumberCounter;
        let thisGender = (thisAhnNum % 2 == 0 ? "Male":"Female");
        let privateAnc = {"Id":thisWTNum};
        privateAnc["RealName"] = "Unknown";
        privateAnc["LastNameAtBirth"] = thisGender;
        privateAnc["LastNameCurrent"] = thisGender;
        privateAnc["BirthNamePrivate"] = "Unknown " + thisGender;
        privateAnc["LongNamePrivate"] = "Unknown " + thisGender;
        privateAnc["ShortName"] = "Unknown " + thisGender;
        privateAnc["Mother"] = 0;
        privateAnc["Father"] = 0;

        if (prevAhnNum % 2 == 0) {
            privateAnc["Father"] = prevWTNum;
        } else {
            privateAnc["Mother"] = prevWTNum;
        }

        console.log({privateAnc},{thisAhnNum});

        thePeopleList[thisWTNum] = privateAnc;

      }

      prevAhnNum = thisAhnNum;
      prevWTNum = thisWTNum;          

      thisAhnNum = Math.floor(thisAhnNum/2);
  }



  // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant

  for (var i = 0; i < testerAhnentafels.length; i++) {
    if (testerAhnentafels[i].indexOf(theDescendantWTNum) > -1) {
      let p1 = testerAhnentafels[i][1];
      addToTesterAhnentafelArray(i,p1,1,p1,{} );
    }
  }


  // Re-Run the calculation of connecting Testers to Ancestors 
  updateLinksToSharedAncestors();

  // Add to ancestorMatch List (so will show up if you return to the Add/Edit Ancestor Gateway Descendants)
  currentMatrix.details.ancestorMatchList.push ({amDescendantWTNum:theDescendantWTNum} );

  // Update the GGDNA Master DATABASE
  
  await retrieveFromSQL("addAncestorMatch", ["mID=" + currentMatrix.matrixID, "aID=" + ancNum,  "WTNum=" + theDescendantWTNum, "WTID=" + theWTID, "ahnNum=" + ahnNum]);

  updateTesterAhnentafelsWithSharedAncestorMatches();

  // Return to list of Ancestors - OR - All Connections from Shared Ancestors to DNA Testers
  toggleMode("toggleMode7");
}      


async function connectAncestorMatchOnLoadingMatrix(amAncestorID,amAhnenNum, amDescendantWTNum ) {
  console.log("connectAncestorMatchOnLoadingMatrix :: TIME TO ADD THE GUTS:", amAncestorID,amAhnenNum, amDescendantWTNum)

  if (!thePeopleList[amDescendantWTNum]) {
    console.log("NOT LOADED YET : thePeopleList[amDescendantWTNum]");
    return;
  }
    // await LOAD new person  - the Gateway Descendant, plus 3 levels of ancestors
  
  let theGatewayDescendantAncestors = await loadInfoFromWikiTree( 'getPeople', amDescendantWTNum,  'ancestors4gatewayDesc');
  console.log({theGatewayDescendantAncestors});


  let theDescendantWTNum = theGatewayDescendantAncestors[0].resultByKey[amDescendantWTNum].Id;
  console.log({theDescendantWTNum});

  if (theDescendantWTNum != amDescendantWTNum) {
    // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!

    document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
    document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: Could not find WikiTree profile :  " + theWTID + "<BR><BR>Please try again.";

    return;
  }

  // ADD the people found to thePeopleList associative array
  for ( peep in theGatewayDescendantAncestors[0].people) {
    if (!thePeopleList[peep]) {
      thePeopleList[peep] = theGatewayDescendantAncestors[0].people[peep];
    }
  }

  console.log(thePeopleList[theDescendantWTNum])


  

  let gatewayAhnentafel = [0, amDescendantWTNum, thePeopleList[amDescendantWTNum].Father, thePeopleList[amDescendantWTNum].Mother];

  if (thePeopleList[amDescendantWTNum].Father > 0) {
    let dad = thePeopleList[thePeopleList[amDescendantWTNum].Father];
    gatewayAhnentafel[4] = dad.Father;
    gatewayAhnentafel[5] = dad.Mother;
  }
  if (thePeopleList[amDescendantWTNum].Mother > 0) {
    let mom = thePeopleList[thePeopleList[amDescendantWTNum].Mother];
    gatewayAhnentafel[6] = mom.Father;
    gatewayAhnentafel[7] = mom.Mother;
  }


  // if (gatewayAhnentafel[ahnNum] && gatewayAhnentafel[ahnNum] > 0 ) {
  //   let gatewayName = thePeopleList[amDescendantWTNum].RealName + " " + thePeopleList[amDescendantWTNum].LastNameAtBirth;
  //   let gatewayAnc  = thePeopleList[gatewayAhnentafel[ahnNum]].RealName + " " + thePeopleList[gatewayAhnentafel[ahnNum]].LastNameAtBirth;
  //   let relationshipArray = ["void","self","Father","Mother","Paternal Grandfather","Paternal Grandmother","Maternal Grandfather","Maternal Grandmother"];
  //   let relationship = relationshipArray[ahnNum];
  //   document.getElementById('gatewayDescendantWarningDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
  //   document.getElementById('gatewayDescendantWarningDIV').innerHTML = "ERROR: The Gateway Descendant chosen (" + gatewayName + ") already has a " + relationship + " on WikiTree : " + gatewayAnc  + ".<BR><BR>Please try again.";

  //   return;
  // }


  // Connect Gateway Descendant to Non WikiTree Ancestor
  let ancNum = amAncestorID ; //document.getElementById("ancNum").value;
  let prevAhnNum = amAhnenNum; //ahnNum;
  let prevWTNum = "A" + ancNum;
  let thisAhnNum = Math.floor(prevAhnNum/2);
  let thisWTNum = "?";

  
  // CHECK TO SEE if Ancestor is IN FACT an actual WikiTree Ancestor (and this is a connection between two WikiTree profiles that aren't already connected - perhaps for a theoretical relationship view ?)
  let thisAncIndexID = currentMatrix.ancestorCrossReference[amAncestorID].i;
  let thisAncestorFromAncestorList = currentMatrix.details.ancestorList[thisAncIndexID];
  if (thisAncestorFromAncestorList.ancestorType == "W" && thisAncestorFromAncestorList.ancestorWTNum > 0) {
      prevWTNum = 1.0 * thisAncestorFromAncestorList.ancestorWTNum;
  }


  while (thisAhnNum >= 1) {
      
      if (gatewayAhnentafel[thisAhnNum] && gatewayAhnentafel[thisAhnNum] > 0) {
        // this person exists already in thePeopleList
        let thisPeep = thePeopleList[ gatewayAhnentafel[thisAhnNum] ];
        if (prevAhnNum % 2 == 0) {
            thisPeep["Father"] = prevWTNum;
        } else {
            thisPeep["Mother"] = prevWTNum;
        }
        thisWTNum = gatewayAhnentafel[thisAhnNum];
      } else {

        // this person does NOT exist in thePeopleList, so we must add a placeholder
        currentNegativeNumberCounter++;
        thisWTNum = "N" + currentNegativeNumberCounter;
        let privateAnc = {"Id":thisWTNum};
        let thisGender = (thisAhnNum % 2 == 0 ? "Male":"Female");
        privateAnc["RealName"] = "Unknown";
        privateAnc["LastNameAtBirth"] = thisGender;
        privateAnc["LastNameCurrent"] = thisGender;
        privateAnc["BirthNamePrivate"] = "Unknown " + thisGender;
        privateAnc["LongNamePrivate"] = "Unknown " + thisGender;
        privateAnc["ShortName"] = "Unknown " + thisGender;
        privateAnc["Mother"] = 0;
        privateAnc["Father"] = 0;

        if (prevAhnNum % 2 == 0) {
            privateAnc["Father"] = prevWTNum;
        } else {
            privateAnc["Mother"] = prevWTNum;
        }

        console.log({privateAnc},{thisAhnNum});

        thePeopleList[thisWTNum] = privateAnc;

      }

      prevAhnNum = thisAhnNum;
      prevWTNum = thisWTNum;          

      thisAhnNum = Math.floor(prevAhnNum/2);
  }



  // Re-Do any ahnentafels that contain the WTNum of the Gateway Descendant

  for (var i = 0; i < testerAhnentafels.length; i++) {
    if (testerAhnentafels && testerAhnentafels[i] && testerAhnentafels[i].indexOf(theDescendantWTNum) > -1) {
      let p1 = testerAhnentafels[i][1];
      addToTesterAhnentafelArray(i,p1,1,p1,{} );
    }
  }


  // Re-Run the calculation of connecting Testers to Ancestors 
  updateLinksToSharedAncestors();
}


function addNonWikiTreeAncestorToPeopleList(thisAnc) {
  console.log("Ready to addNonWikiTreeAncestorToPeopleList", thisAnc);
  let theAncRecord = {Father:0, Mother:0};

  theAncRecord.Gender = thisAnc.ancestorGender;
  theAncRecord.IsLiving = thisAnc.ancestorIsLiving;
  theAncRecord.RealName = thisAnc.ancestorName.replace(thisAnc.ancestorLNAB,"").trim();
  theAncRecord.LastNameAtBirth = thisAnc.ancestorLNAB;
  theAncRecord.Id = "A" + thisAnc.ancestorID;
  theAncRecord.Name = thisAnc.ancestorName;


  thePeopleList[theAncRecord.Id] = theAncRecord;
    // testerBio : "BirthDate:1950s|BirthDateDecade:|BirthLocation:Ontario, Canada|"
}  

async function updateSharedAncestor(ancNum) {
  console.log("updateAncestor", {ancNum});
  let ancI = currentMatrix.ancestorCrossReference[ancNum].i;
  let ancRec = currentMatrix.details.ancestorList[ancI];
  let ancPeep = thePeopleList[ancNum];
  console.log({ancRec});
  console.log({ancPeep});

  let theBio = ancRec.ancestorBio;

  let fieldsToUpdate = ["BirthDate","BirthLocation","DeathDate","DeathLocation"];

  for (var i = 0; i < fieldsToUpdate.length; i++) {
    let thisField = fieldsToUpdate[i];
    if (document.getElementById("EditAnc" + thisField) && document.getElementById("EditAnc" + thisField).value) {
      theBio = updateBioString(theBio, thisField, document.getElementById("EditAnc" + thisField).value);
    }
  }
  console.log({theBio});
  ancRec.ancestorBio = theBio;

  let newName = document.getElementById("EditAncFullName").value;
  let newLNAB = document.getElementById("EditAncLNAB").value;

  ancRec.ancestorName = newName;
  ancRec.ancestorLNAB = newLNAB;

  let newGender = "Male";
  if (document.getElementById("OtherGenderFemale").checked== true) {
    newGender = "Female";
  };
  ancRec.ancestorGender = newGender;


  let newIsLiving = 0;
  if (document.getElementById("IsOtherLiving").checked== true) {
    newIsLiving = 1;
  };
  ancRec.ancestorIsLiving = newIsLiving;

  let updated = await retrieveFromSQL("updateAncestor", ["ID=" + currentMatrix.matrixID, "AncID=" + ancRec.ancestorID , "name=" + newName, "LNAB=" + newLNAB ,
    "gender=" + newGender, "living=" + newIsLiving, "bio=" + theBio]);

  console.log({updated});

  if (updated == true) {
    toggleMode("toggleMode0");
  }
}


function subAncestor() {
  if (matrixStatus.numAncestors > 0) {
    // matrixStatus.numAncestors--;
    // updateButtonBarIconsAndCounters("toggleMode6") ;
  }
}



async function loadUpWikiTreeSharedAncestor(WTID) {
  let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  console.log({responsePerson});
  let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  let responseTests = await loadInfoFromWikiTree("getConnectedDNATestsByProfile",WTID,"DNAtests");
  console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNAnum" : 0, "mtDNAnum":0, "yDNAnum":0, "auDNATesters":{}, "mtDNATesters":{}, "yDNATesters":{}, "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let HaploY = "";
  let HaploMT = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
      


  if (responseTests && responseTests[0] && responseTests[0].dnaTests && responseTests[0].dnaTests.length > 0) {
    for (var i = 0; i < responseTests[0].dnaTests.length; i++) {
      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type].push(responseTests[0].dnaTests[i]);

      // DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].dna_name + "</LI>";
      if (!DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name]) {
        DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "num"]++;
        DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name] = {dna_type:responseTests[0].dnaTests[i].dna_type, Name:responseTests[0].dnaTests[i].taker.Name, Id:responseTests[0].dnaTests[i].taker.Id, haplo:responseTests[0].dnaTests[i].haplo, haplom:responseTests[0].dnaTests[i].haplom, gedmatch:responseTests[0].dnaTests[i].gedmatch, mitoydna:responseTests[0].dnaTests[i].mitoydna};
      } else {

        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].gedmatch == "" && responseTests[0].dnaTests[i].gedmatch > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].gedmatch = responseTests[0].dnaTests[i].gedmatch;
        }
        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplo == "" && responseTests[0].dnaTests[i].haplo > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplo = responseTests[0].dnaTests[i].haplo;
        }
        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplom == "" && responseTests[0].dnaTests[i].haplom > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].haplom = responseTests[0].dnaTests[i].haplom;
        }
        if (DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].mitoydna == "" && responseTests[0].dnaTests[i].mitoydna > "") {
          DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "Testers"][responseTests[0].dnaTests[i].taker.Name].mitoydna = responseTests[0].dnaTests[i].mitoydna;
        }
      }

      // DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].taker.dna_name + "</LI>";

      // if (responseTests[0].dnaTests[i].dna_type == "auDNA" && GEDmatchID == "" && responseTests[0].dnaTests[i].gedmatch > "") {
      //   GEDmatchID = responseTests[0].dnaTests[i].gedmatch;
      // } else if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && mitoYDNA_mtDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
      //   mitoYDNA_mtDNAkit = responseTests[0].dnaTests[i].mitoydna;
      // } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && mitoYDNA_yDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
      //   mitoYDNA_yDNAkit = responseTests[0].dnaTests[i].mitoydna;
      // }

      // if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && HaploMT == "" && responseTests[0].dnaTests[i].haplom > "") {
      //   HaploMT = responseTests[0].dnaTests[i].haplom;
      // } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && HaploY == "" && responseTests[0].dnaTests[i].haplo > "") {
      //   HaploY = responseTests[0].dnaTests[i].haplo;
      // }
    }
  }

  if (DNAtestsArrayObject.auDNAnum == 0) {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList += "<UL>" ;
    for ( var obj in DNAtestsArrayObject.auDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.auDNATesters[obj] ); 
    
      DNAtestsArrayObject.auDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.auDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterAU_" + DNAtestsArrayObject.auDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.auDNATesters[obj].Name + 
      (DNAtestsArrayObject.auDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.auDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.auDNATesters[obj].gedmatch + "</A>": "") + 
      (DNAtestsArrayObject.auDNATesters[obj].haplom > "" ? ", <I>(mt haplo: " + DNAtestsArrayObject.auDNATesters[obj].haplom + ")</I>": "") + 
      (DNAtestsArrayObject.auDNATesters[obj].haplo > "" ? ", <I>(Y haplo: " + DNAtestsArrayObject.auDNATesters[obj].haplo + ")</I>": "") + 
        "</LI>";

      fillInSpanNameFor("SharedAncestorTesterAU_", DNAtestsArrayObject.auDNATesters[obj].Name);      
    }

    DNAtestsArrayObject.auDNATestsList += "</UL>" ;
  }


  if (DNAtestsArrayObject.mtDNAnum == 0) {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList += "<UL>" ;
    for ( var obj in DNAtestsArrayObject.mtDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.mtDNATesters[obj] ); 
    
      DNAtestsArrayObject.mtDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.mtDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterMT_" + DNAtestsArrayObject.mtDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.mtDNATesters[obj].Name + 
      (DNAtestsArrayObject.mtDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + "</A>": "") + 
      (DNAtestsArrayObject.mtDNATesters[obj].haplom > "" ? ", mt haplo: <B>" + DNAtestsArrayObject.mtDNATesters[obj].haplom + "</B>" : "") + 
      (DNAtestsArrayObject.mtDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + "</A>" : "") + 
        "</LI>";

      fillInSpanNameFor("SharedAncestorTesterMT_", DNAtestsArrayObject.mtDNATesters[obj].Name);      
    }

    DNAtestsArrayObject.mtDNATestsList += "</UL>" ;
  }


  if (DNAtestsArrayObject.yDNAnum == 0) {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList += "<UL>" ;
    for ( var obj in DNAtestsArrayObject.yDNATesters) { 
      console.log ("auDNA: ", DNAtestsArrayObject.yDNATesters[obj] ); 
    
      DNAtestsArrayObject.yDNATestsList += "<LI>" + "<A target=_blank href='https://www.wikitree.com/wiki/" + DNAtestsArrayObject.yDNATesters[obj].Name + "'>" + "<SPAN id=SharedAncestorTesterY_" + DNAtestsArrayObject.yDNATesters[obj].Name + "></SPAN>" + "</A>" + ", " + DNAtestsArrayObject.yDNATesters[obj].Name + 
      (DNAtestsArrayObject.yDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.yDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.yDNATesters[obj].gedmatch + "</A>": "") + 
      (DNAtestsArrayObject.yDNATesters[obj].haplo > "" ? ", Y haplo: <B>" + DNAtestsArrayObject.yDNATesters[obj].haplo + "</B>" : "") + 
      (DNAtestsArrayObject.yDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + DNAtestsArrayObject.yDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.yDNATesters[obj].mitoydna + "</A>" : "") + 
        "</LI>";

      fillInSpanNameFor("SharedAncestorTesterY_", DNAtestsArrayObject.yDNATesters[obj].Name);      
    }

    DNAtestsArrayObject.yDNATestsList += "</UL>" ;
  }

  console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  // document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  // document.getElementById("addDNAtesterTR").style.display = "none" ; 
  // document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddSharedAncestorUpdateInfoTR").style.display = "revert" ; 
  // document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  if (!personObj.BirthLocation) {
    personObj.BirthLocation = "";
  }

  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>Shared Ancestor:</B></TD><TD><A target=_blank href=\"https://www.wikitree.com/wiki/" + personObj.Name + "\"  >" + personObj.RealName + " " + personObj.LastNameAtBirth + "</A>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + personObj.Name +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";

  let birthInfo = personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation ;
  if (personObj.BirthDate && personObj.BirthDate > "") {
      birthInfo = personObj.BirthDate.replace(/-00/g,"") + "<BR/>" + personObj.BirthLocation ;
  }
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + birthInfo + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  if (isLiving == "false"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Died:</B></TD><TD>" + personObj.DeathDate + "<BR/>" + personObj.DeathLocation + "</TD></TR>";
  }
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>Related DNA Test Takers</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Female"){
    theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  }
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  // theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  //   theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
  //   theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
  //   if (personObj.Gender == "Male"){
  //     theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org YDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
  //   }
  // theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  // theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
  // if (personObj.Gender == "Male"){
  //   theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
  // }

  theInnerHTML += "</TABLE>";

  document.getElementById("AddSharedAncestorUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddSharedAncestorTableTopH2").innerHTML = "Shared Ancestor added!";
	//   TesterTypeRadioBtnTR
	// AddTestsUpdateInfoTR
	// addDNAtesterTR
	// saveDNAtesterTR

    // 1 ancestorID Primary  bigint          AUTO_INCREMENT  
    // 2 ancestorWTID  varchar(100)            
    // 3 ancestorWTNum int           
    // 4 ancestorName  varchar(100)            
    // 5 ancestorType  char(1)           
    // 6 ancestorMatrixID  int           
    // 7 ancestorBio varchar(1000) 


  let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|" + "BirthLocation:" + personObj.BirthLocation + "|" + 
    "DeathDate:" + personObj.DeathDate + "|" + "DeathDateDecade:" + personObj.DeathDateDecade + "|" + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewSharedAncestor", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID, "type=W", "WTNum=" + personObj.Id, "name=" + personObj.RealName + " " + personObj.LastNameAtBirth,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "bio=" + theBio ]);

  document.getElementById("addAncestorTR").style.display = "none";
  document.getElementById("TesterTypeRadioBtnTR").style.display = "none";

  await getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );

  $(".NEWonWTreeRow").map(function() { this.style.display = "revert" ; });
  document.getElementById("editAncestorButton").setAttribute("onclick","editAncestor(" + (personObj.Id) + ");");

  // UPDATE:
  	//		* currentMatrix.ancestorCrossReference  (Array)
	 updateAncestorsCrossReference();

	//		* currentMatrix.details.testerList[t]['ancestorMatches']  
	 updateLinksToSharedAncestors();

	updateButtonBarIconsAndCounters("toggleMode5");
}

async function loadNonWikiTreeAncestor() {
  // let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  // console.log({responsePerson});
  // let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  // let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  // console.log({responseTests});

  
  // console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addAncestorTR").style.display = "none" ; 
  // document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddSharedAncestorUpdateInfoTR").style.display = "revert" ; 
  // document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  let personObj = {};

  personObj.FullName = document.getElementById("NotWTreeFullName").value;
  personObj.LastNameAtBirth = document.getElementById("NotWTreeLastName").value;
  personObj.BirthDate = document.getElementById("NotWTreeBirthDate").value;
  personObj.BirthLocation = document.getElementById("NotWTreeBirthLocation").value;
  personObj.DeathDate = document.getElementById("NotWTreeDeathDate").value;
  personObj.DeathLocation = document.getElementById("NotWTreeDeathLocation").value;
  personObj.Gender = document.getElementById("OtherGenderMale").checked == true ? "Male" : "Female";
  personObj.IsLiving = document.getElementById("IsOtherLiving").checked;

  
  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD>" + personObj.FullName  +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + "<I>n/a</I>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDate + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Died:</B></TD><TD>" + personObj.DeathDate + "<BR/>" + personObj.DeathLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  
  theInnerHTML += "</TABLE>";

  document.getElementById("AddSharedAncestorUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddSharedAncestorTableTopH2").innerHTML = "Ancestor added!";
//   TesterTypeRadioBtnTR
// AddTestsUpdateInfoTR
// addDNAtesterTR
// saveDNAtesterTR

//   NotWTreemitoHaploMT

// NotWTreemitoHaploY

  let bioFields = ["BirthDate","BirthLocation","DeathDate","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|"  + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" + "DeathDate:" + personObj.DeathDate + "|"  + "|"  + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewSharedAncestor", ["ID=" + currentMatrix.matrixID, "WTID=none" , "type=O", "WTNum=" + personObj.Id, "name=" + personObj.FullName ,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "bio=" + theBio ]);

  // await retrieveFromSQL("addNewSharedAncestor", ["ID=" + currentMatrix.matrixID, "WTID=none", "type=O", "WTNum=" + personObj.Id, "name=" + personObj.FullName,
  //   "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
  //   "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  await getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );

  updateTestersCrossReference();
  updateAncestorsCrossReference();
  updateButtonBarIconsAndCounters("toggleMode0");

  let ancestorID = currentMatrix.details.ancestorList[ currentMatrix.details.ancestorList.length - 1].ancestorID;
  $(".NEWonWTreeRow").map(function() { this.style.display = "revert" ; });
  document.getElementById("editAncestorButton").setAttribute("onclick","editAncestor(" + (ancestorID) + ");");


}

function addSharedAncestor() {
  let isWikiTreer = !($(".WikiTreeMemberRow")[0].style.display == "none");
  console.log("ADDING A WIKITREE PROFILE: ", {isWikiTreer});
  if (isWikiTreer && document.getElementById("IsWTreeID").value.trim() == "") {
    console.log("NEED A VALUE HERE !!!!");
    showWarningMessage("<B>You need to enter a valid WikiTree ID.</B><BR><I>e.g. Clarke-11007</I>");
  } else if (isWikiTreer) {
    let theWTID = document.getElementById("IsWTreeID").value.trim();
    console.log("Will have to load up the profile of " + theWTID);
    loadUpWikiTreeSharedAncestor(theWTID);
    showWarningMessage("");



  } else if (isWikiTreer == false && (document.getElementById("NotWTreeFullName").value.trim() == "" || document.getElementById("NotWTreeLastName").value.trim() == "" || document.getElementById("NotWTreeBirthDate").value.trim() == "" || document.getElementById("NotWTreeBirthLocation").value.trim() == "")) {
    showWarningMessage("<B>You need to enter information in all four fields below.</B><BR><I>(even if it is simply 'Unknown' or 'Private')</I>");
  } else if (isWikiTreer == false && (document.getElementById("OtherGenderMale").checked  == false && document.getElementById("OtherGenderFemale").checked == false)) {
    showWarningMessage("<B>You need to choose a Gender.</B><BR><I>(Click the appropriate radio button below)</I>");
  } else if (isWikiTreer == false) {
    console.log("Will have to load up the profile of " + document.getElementById("NotWTreeFullName").value.trim());
    loadNonWikiTreeAncestor();

    showWarningMessage("");
  }

}

function findNonWTancestorWithAhnNum(testerNum, ahnNum) {
  console.log("Need to now findNonWTancestorWithAhnNum for ", testerNum, "ahnN #", ahnNum);

  // light up the cell in question
  for (var i = 2; i < 32; i++) {
    document.getElementById("GGFFMMcell" + i).style.backgroundColor = "white";
  }
  document.getElementById("GGFFMMcell" + ahnNum).style.backgroundColor = "yellow";

  let thisAhnNum = ahnNum;
  let theTester = currentMatrix.details.testerList[currentMatrix.testerCrossReference[testerNum].i];
  let lookingFor = "";
  let descendancyDetails = "";
  let DIVhtml = "<B>ENTER the WIKITREE ID </B><I>(e.g. Clarke=11007)</I> <B> for the<BR>" + grandAhnNumRelationshipOf(thisAhnNum) + " of " + theTester.testerName + "</B><BR/><BR/>";
  DIVhtml += "<input type=text id=newAncestorWikiTreeID4NonWikiTreer><BR/>specifically, ";

  while (thisAhnNum > 1) {
    console.log( grandAhnNumRelationshipOf(thisAhnNum) + " of " + theTester.testerName) ;
    if (lookingFor > "") {
      descendancyDetails += "&darr;<BR/>";
    }
    descendancyDetails += grandAhnNumRelationshipOf(thisAhnNum) + " of " + theTester.testerName + "<BR/>";
    lookingFor = (thisAhnNum % 2 == 0 ? "father":"mother") + (lookingFor>""?"'s ":"") + lookingFor;

    thisAhnNum = Math.floor(thisAhnNum/2);
    if (thisAhnNum > 1) {document.getElementById("GGFFMMcell" + thisAhnNum).style.backgroundColor = "lightyellow";}


  }
  console.log(theTester.testerName);
  console.log("We are looking for: ", theTester.testerName + "'s " + lookingFor);

  DIVhtml +="we are looking for: <B>" + theTester.testerName + "</B>'" + (theTester.testerName.substr(-1) == "s" ?"":"s")+ " " + lookingFor;
  DIVhtml += "<BR/><BR/><BR/>" + descendancyDetails + "<BR/><BR/>";
  DIVhtml += "<button onclick=connectAncestorToNonWikiTreer("+testerNum + "," +ahnNum+");>Connect WikiTree Ancestor to " + theTester.testerName + "</button>" + "<BR/><BR/>";

  document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid orange 5px; border-radius:30px;";
  document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = DIVhtml;
}

