// ggDNAlists


function addSpecialButton(btnType = "info", btnFn = "sayHiThere", btnParameters = "") {
  
  let onClickCode = "onclick='" + btnFn +"(" + btnParameters + ");' ";
    onClickCode = `onclick=` + btnFn +`('` + btnParameters + `'); `;
  if (btnType == "info") {
      return  `<button class="small" ` + onClickCode + ` style="border-radius:30px;background-color:blue;color:white; text-transform:lowercase; font-style:italic; font-weight:bold; padding:1px 7px 1px 7px; margin-right:2px; ">i</button>` 
  } else if (btnType == "add") {
       return `<button class="small" ` + onClickCode + ` style="border-radius:30px;background-color:darkgreen;color:white; font-weight:bold; padding:2px 6px 1px 6px; ">+</button>`

  } else if (btnType == "swap") {
       return `<button class="small"  ` + onClickCode + ` style="border-radius:30px;background-color:orange;color:blue; font-weight:bold; font-size:larger; padding:0px 6px 2px 6px; ">&harr;</button>`
  } else if (btnType == "edit") {
       return `<A ` + onClickCode + `><IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px /></A>`;
  }
}




function showListTesters() {
  document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "DNA Testers";
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:""};

  listObj.num = matrixStatus.numTesters;
  listObj.singleThingName = "DNA Tester";
  listObj.regFields = ["testerID","testerName","testerBio|B"];
  listObj.extFields = ["testerGender","testerGEDmatch","testerMitoYmtKit","testerMitoYyKit","testerHaploMT","testerHaploY"];
  listObj.addFn = "toggleMode('toggleMode1');";
  listObj.subFn = "toggleMode('toggleMode2');";
  listObj.dbTable = "testerList";

  if (currentMatrix.adminRole == "viewer") {
  		listObj.addFn = ""; listObj.subFn = "";
  } else if (currentMatrix.adminRole == "contributor") {
  		listObj.subFn = "";
  }
  showListOfThings( listObj ) ;
}
  
function showListAncestors() {
  document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "Shared Ancestors";
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:""};

  listObj.num = matrixStatus.numAncestors;
  listObj.singleThingName = "Shared Ancestor";
  listObj.regFields = ["ancestorID","ancestorName","ancestorBio|BD", "ancestorGender"];
  listObj.extFields = [];
  listObj.addFn = "toggleMode('toggleMode5');";
  listObj.subFn = "toggleMode('toggleMode6');";
  listObj.dbTable = "ancestorList";

  if (currentMatrix.adminRole == "viewer") {
  		listObj.addFn = ""; listObj.subFn = "";
  } else if (currentMatrix.adminRole == "contributor") {
  		listObj.subFn = "";
  }
  showListOfThings( listObj ) ;
}

function showListUsers(role) {
  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:""};

  listObj.num = currentMatrix.details["num" + role + "s"];
  listObj.singleThingName = role[0].toUpperCase() + role.substring(1);

  if (role == "access") {
    listObj.num = currentMatrix.details.numadmins + currentMatrix.details.numowners + currentMatrix.details.numcontributors + currentMatrix.details.numviewers;
    listObj.singleThingName = "WikiTree Members with Access";
  }

  listObj.regFields = ["adminID","adminName","adminRole", "adminSettings",  "adminLastLogin"];
  listObj.extFields = [];
  listObj.addFn = "addAdmin('"+ role +"');";
  if (role == "owner") {
    listObj.addFn = "";
    if (currentMatrix.adminRole == "owner"){
	    listObj.changeFn = "changeOwner();";
	}
  }
  listObj.subFn = "";
  listObj.dbTable =  role + "List";
  if (currentMatrix.adminRole == "viewer" || currentMatrix.adminRole == "contributor") {
  		listObj.addFn = ""; listObj.subFn = "";
  }
  
  showListOfThings( listObj ) ;
}
  
function showListMatches(showExtraIcons = true) {
  if (currentMatrix.adminRole == "viewer") { 
  	showExtraIcons = false;
  	// document.getElementById("showExtraIconsLABEL").style.display = "none";
  }

  let listObj = {num:0,singleThingName:"", regFields:[], extFields:[], addFn:"", subFn:"",headingOverride:"",dbTable:"",extraIcons:showExtraIcons};

  listObj.num = matrixStatus.numDNAmatches;
  listObj.singleThingName = "DNA Match";
  listObj.regFields = ["dmID","dmTester1ID|T","dmTester1ID|T", "dmType", "dmAmount"];
  listObj.extFields = ["dmNotes"];
  listObj.addFn = "toggleMode('toggleMode9');";
  listObj.subFn = "";
  listObj.dbTable = "DNAmatches";

  if (currentMatrix.adminRole == "viewer") {
  		listObj.addFn = ""; listObj.subFn = "";
  } else if (currentMatrix.adminRole == "contributor") {
  		listObj.subFn = "";
  }

  showListOfMatches( listObj ) ;
}
  

function trashThingFromList( type, popupID) {
  console.log("trashThingFromList", {type}, {popupID});

  if (type == "tester") {
    let testerNum = currentMatrix.testerCrossReference[popupID].i;
    removeDNAtester(testerNum);
  } else if (type == "ancestor") {
    let ancestorNum = currentMatrix.ancestorCrossReference[popupID].i;
    removeAncestor(ancestorNum);
  } else if (type == "admin") {
    let adminNum =  popupID;
    removeAdminUser(adminNum);
  } else if (type == "DNAmatch") {
    removeDNAmatch(popupID);
    
  }
}

function showListOfThings( listObj ) {
  console.log({listObj});

  // SETUP the LIST of THINGS with a TITLE, and a BACK link, and a SHOW EXTENDED FIELDS checkbox
  // ========================
  let theListTitle = listObj.singleThingName + (listObj.num == 1 ? "" : "s");
  theListTitle = theListTitle.replace("sss","ss");
  console.log({theListTitle});

  let theInnerHTML = "<TR><TD>"+
    "<P align=right><A onclick='toggleMode(\"toggleMode0\");'>&lt; Back</A></P>"+
    "<H2>" + listObj.num  + " " + theListTitle + "</H2>" +
    (listObj.extFields.length > 0 ? "<P align=left><label><input onclick='showHideExtendedListFields();' type=checkbox id=showExtendedFieldsCheckBox value=1 />show extra fields</label></P>" : "");

  theInnerHTML += "<TABLE border=1>";


  // SETUP the LIST of THINGS with the FIELD NAMES (column headings)
  // ========================
  theInnerHTML += "<TR>";
  let startOfUniqueFieldName = listObj.regFields[0].length - 2;
  let starterOfFieldNames = listObj.regFields[0].substring(0,startOfUniqueFieldName);
  for (var j = 0; j < listObj.regFields.length; j++) {
    let colSpan = "";
    if (listObj.regFields[j] == starterOfFieldNames + "Name") {
      colSpan = " colspan=2 ";
    }
    theInnerHTML += "<TH " + colSpan + " style='padding:5px;' >" + listObj.regFields[j].replace("|BD","").replace("|B","").substring(startOfUniqueFieldName)  + "</TH>";
  }

  if (starterOfFieldNames == "tester"){
    // ADD 3 columns for Tests Taken
    theInnerHTML += "<TH colspan=3 style='padding:5px;'>" + "Tests Taken<BR/>" + " auDNA &nbsp;&nbsp; mtDNA &nbsp;&nbsp; Y DNA"  + "</TH>";
  }

  for (var j = 0; j < listObj.extFields.length; j++) {
    theInnerHTML += "<TH style='padding:5px; display:none;'  class=extField>" + listObj.extFields[j].substring(startOfUniqueFieldName)  + "</TH>";
  }

  theInnerHTML += "</TR>";

  // SETUP the LIST of THINGS with the individual row content
  // ========================
  for (var i = 0; i < currentMatrix.details[listObj.dbTable].length; i++) {
    theInnerHTML += "<TR>";

    for (var j = 0; j < listObj.regFields.length; j++) {
      let cellContents = currentMatrix.details[listObj.dbTable][i] [ listObj.regFields[j] ] ;

      // TREAT the |B Birth fields in a special way
      if (listObj.regFields[j].indexOf("|B") > -1) {
        let workingField = listObj.regFields[j].substring(0, listObj.regFields[j].indexOf("|B") );
        // console.log({workingField});
        let theBio = currentMatrix.details[listObj.dbTable][i] [ workingField ].split("|") ;
        // console.log({theBio});

        cellContents = "";
        for (var k = 0; k < theBio.length; k++) {
          let thisBioInfo = theBio[k];
          if (thisBioInfo.indexOf('BirthDate:') > -1 && thisBioInfo.length > 10) {
            cellContents += thisBioInfo.substring(10);
          } else if (thisBioInfo.indexOf('BirthDateDecade:') > -1 && thisBioInfo.length > 16) {
            cellContents += thisBioInfo.substring(16);
          }  
          if (thisBioInfo.indexOf('BirthLocation:') > -1 && thisBioInfo.length > 14) {
            if (cellContents > "") {cellContents +=", ";}
            cellContents += thisBioInfo.substring(14);
          } 
        }

        if (cellContents > "") {
          cellContents = "b. " + cellContents;
        }

        if (listObj.regFields[j].indexOf("|BD") > -1) {
          let cellContents2 = "";
          for (var k = 0; k < theBio.length; k++) {
            let thisBioInfo = theBio[k];
            if (thisBioInfo.indexOf('DeathDate:') > -1 && thisBioInfo.length > 10) {
              cellContents2 += thisBioInfo.substring(10);
            } else if (thisBioInfo.indexOf('DeathDateDecade:') > -1 && thisBioInfo.length > 16) {
              cellContents2 += thisBioInfo.substring(16);
            }  
            if (thisBioInfo.indexOf('DeathLocation:') > -1 && thisBioInfo.length > 14) {
              if (cellContents2 > "") {cellContents2 +=", ";}
              cellContents2 += thisBioInfo.substring(14);
            } 
          }

          if (cellContents2 > "") {
            cellContents += "<BR/>d. " + cellContents2;
          }

        }


      } else if (j==1 && listObj.regFields[j] == starterOfFieldNames + "Name" && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] > "" && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] != "none") {
        cellContents = "<A target=_blank href=\"https://wikitree.com/wiki/" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] + "\">" + cellContents + "</A>" ;
      }

      let theTDstyle = "padding:5px;";
      let addInfoBtn = "" ;
      let addEditBtn = "" ;
      let trashBtn = "";

      if (listObj.regFields[j] == starterOfFieldNames + "Name" ) {
        let thePopupID = currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTNum" ];
        if (currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "WTID" ] == "none") {
          thePopupID = currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "ID" ];
        }
        theTDstyle += " border-right:none;";
        addInfoBtn = "</TD><TD style='border-left:none;'>" + 
      `<button class="small" onclick="showPersonPopup(` + thePopupID + `);" style="margin-right:4px; border-radius:30px;background-color:blue;color:white; text-transform:lowercase; font-style:italic; font-weight:bold; padding:1px 7px 1px 7px; ">i</button>`
        ;
        if (currentMatrix.adminRole != "viewer"){
                addEditBtn =  "<A onclick=editThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://www.wikitree.com/images/icons/icon-edit.svg height=18px />" +"</A>";
            }
        if (currentMatrix.adminRole != "viewer" && currentMatrix.adminRole != "contributor"){
	        trashBtn =  "<A onclick=trashThingFromList('" + starterOfFieldNames + "'," + thePopupID + ");>" + "<IMG src=https://apps.wikitree.com/apps/clarke11007/pix/ggDNAmatrix/bin.png height=18px />" +"</A>";
	    }

	     if (listObj.regFields[j + 1] == "adminRole") {
	    	let cellContentsNext = currentMatrix.details[listObj.dbTable][i] [ listObj.regFields[j+1] ] ;
	    	if (cellContentsNext == "owner") {
	    		addEditBtn = "";
	    		trashBtn = "";
	    	}
	    }
	   

      }

      theInnerHTML += "<TD style='"+theTDstyle+"' >" + cellContents + addInfoBtn + addEditBtn + trashBtn + "</TD>";
    }

    if (starterOfFieldNames == "tester") {
        // ADD the 3 columns with checkmarks for TESTERS, based on the types of tests they've taken
        let auYES = false;
        let mtYES = false;
        let yYES = false;
        let thisTestersTesterTests = "|" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "Tests" ]  + "|";
    
        mtYES = (thisTestersTesterTests.indexOf("|4|") > -1) || (thisTestersTesterTests.indexOf("|7|") > -1) || (thisTestersTesterTests.indexOf("|10|") > -1);
        yYES = (thisTestersTesterTests.indexOf("|3|") > -1) || (thisTestersTesterTests.indexOf("|8|") > -1) || (thisTestersTesterTests.indexOf("|11|") > -1);
        auYES = (thisTestersTesterTests.indexOf("|1|") > -1) || (thisTestersTesterTests.indexOf("|2|") > -1) || (thisTestersTesterTests.indexOf("|6|") > -1) || (thisTestersTesterTests.indexOf("|9|") > -1) || (thisTestersTesterTests.indexOf("|12|") > -1) || (thisTestersTesterTests.indexOf("|13|") > -1);
    
        theInnerHTML += "<TD align=center tyle='padding:5px;' >" + (auYES ? "&check;" : "&nbsp;") + "</TD>";
        theInnerHTML += "<TD align=center tyle='padding:5px;' >" + (mtYES ? "&check;" : "&nbsp;") + "</TD>";
        theInnerHTML += "<TD align=center tyle='padding:5px;' >" + (yYES ? "&check;" : "&nbsp;") + "</TD>";
    }

    for (var j = 0; j < listObj.extFields.length; j++) {
      let cellContents = currentMatrix.details[listObj.dbTable][i] [ listObj.extFields[j] ];

      if (listObj.extFields[j] == starterOfFieldNames + "GEDmatch"  && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "GEDmatch" ] > "") {
        cellContents = "<A target=_blank href=\"https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "GEDmatch" ] + "\">" + cellContents + "</A>" ;
      } else if (listObj.extFields[j] == starterOfFieldNames + "MitoYmtKit"  && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYmtKit" ] > "") {
        cellContents = "<A target=_blank href=\"https://www.mitoydna.org/public/mtKit?MtyID=" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYmtKit" ] + "\">" + cellContents + "</A>" ;
      } else if (listObj.extFields[j] == starterOfFieldNames + "MitoYyKit"  && currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYyKit" ] > "") {
        cellContents = "<A target=_blank href=\"https://www.mitoydna.org/public/yKit?MtyID=" + currentMatrix.details[listObj.dbTable][i] [starterOfFieldNames + "MitoYyKit" ] + "\">" + cellContents + "</A>" ;
      }
       
      // (DNAtestsArrayObject.mtDNATesters[obj].gedmatch > "" ? ", GEDmatch: <A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + ">" + DNAtestsArrayObject.mtDNATesters[obj].gedmatch + "</A>": "") + 
      // (DNAtestsArrayObject.mtDNATesters[obj].haplom > "" ? ", mt haplo: <B>" + DNAtestsArrayObject.mtDNATesters[obj].haplom + "</B>" : "") + 
      // (DNAtestsArrayObject.mtDNATesters[obj].mitoydna > "" ? ", mitoYDNA kit #: <A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + ">" + DNAtestsArrayObject.mtDNATesters[obj].mitoydna + "</A>" : "") + 
     

      theInnerHTML += "<TD  style='padding:5px; display:none;'  class=extField>" + cellContents + "</TD>";
    }
    theInnerHTML += "</TR>";
  }
  theInnerHTML += "</TABLE>";

  if (listObj.addFn > "") {
    theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.addFn + " class=small>Add " + listObj.singleThingName + "</button></P>";
  }
  if (listObj.changeFn > "") {
    theInnerHTML += "<BR><BR><P align=center><button  class='small bkgdDarkGreen' onclick=" + listObj.changeFn + " class=small>Change " + listObj.singleThingName + "</button></P>";
  }
  if (listObj.subFn > "") {
    theInnerHTML += "<P align=center><button  class='small bkgdDarkRed' onclick=" + listObj.subFn + " class=small>Remove " + listObj.singleThingName + "</button></P>";
  }

  theInnerHTML += "</TD></TR>";

  document.getElementById("theBlobTable").innerHTML = theInnerHTML;
}

function editThingFromList(thingType, thingID) {
  console.log("About to EDIT a ",thingType,"with ID:",thingID);
  if (thingType == "tester") {
    editTester(thingID);
  } else if (thingType == "ancestor") {
    editAncestor(thingID);
  } else if (thingType == "admin") {
    editAdmin(thingID);
  }
}
