// ggDNAdrawing

function getDisplayNameObject(thePerson,theStyle="Full", personWidth=100) {
	// console.log("getDisplayNameObject",thePerson,{theStyle}, {personWidth});

	let theObj = {name:"Private!",width:personWidth};

	if (!thePerson) {
		return theObj;
	}

	if (theStyle == "Living") {
		theObj.name = "Living";
		return theObj;
	}

	if (thePerson.Name) {
		if (!thePerson.BirthNamePrivate) {
			thePerson.BirthNamePrivate = thePerson.Name;
		}
		if (!thePerson.LongNamePrivate) {
			thePerson.LongNamePrivate = thePerson.Name;
		}
		if (!thePerson.ShortName) {
			thePerson.ShortName = thePerson.Name;
		}
		if (!thePerson.LastNameCurrent) {
			thePerson.LastNameCurrent = thePerson.LastNameAtBirth;
		}
	} else if (thePerson.RealName == "Private" && thePerson.LastNameAtBirth == "Person") {
		thePerson.Name = "Private Person";
		if (!thePerson.BirthNamePrivate) {
			thePerson.BirthNamePrivate = thePerson.Name;
		}
		if (!thePerson.LongNamePrivate) {
			thePerson.LongNamePrivate = thePerson.Name;
		}
		if (!thePerson.ShortName) {
			thePerson.ShortName = thePerson.Name;
		}
		if (!thePerson.LastNameCurrent) {
			thePerson.LastNameCurrent = thePerson.LastNameAtBirth;
		}
	} 

	if (theStyle == "Full") {
		// ['LNAB','CLN','Long','CAPS'];
		if (currentMatrix.settings.NameFormat == "LNAB") {
			theObj.name = thePerson.BirthNamePrivate;
		} else if (currentMatrix.settings.NameFormat == "CLN") {
			theObj.name = thePerson.ShortName;
		} else if (currentMatrix.settings.NameFormat == "Long") {
			theObj.name = thePerson.LongNamePrivate;
		}

		theObj.name = theObj.name.replace( thePerson.LastNameCurrent , "<BR/>"  + thePerson.LastNameCurrent );
		theObj.name = theObj.name.replace( "(" + thePerson.LastNameAtBirth + ")" , "<BR/>("  + thePerson.LastNameAtBirth  + ")");
		if (currentMatrix.settings.LastNameAllCaps == true) {
			theObj.name = theObj.name.replace( thePerson.LastNameAtBirth , thePerson.LastNameAtBirth.toUpperCase() ).replace( thePerson.LastNameCurrent , thePerson.LastNameCurrent.toUpperCase() )
		}

	} else if (theStyle == "First") {
		// ['LNAB','CLN','Long','CAPS'];
		if (currentMatrix.settings.NameFormat == "LNAB" || currentMatrix.settings.NameFormat == "CLN") {
			if (thePerson.RealName) {
				theObj.name = thePerson.RealName;
			} else if (thePerson.FirstName) {
				theObj.name = thePerson.FirstName;
			} else {
				theObj.name = "PrivateFirst";
			}
		 
		} else if (currentMatrix.settings.NameFormat == "Long") {
			if (thePerson.FirstName) {
				theObj.name = thePerson.FirstName;
			} else if (thePerson.RealName) {
				theObj.name = thePerson.RealName;
			} else {
				theObj.name = "PrivateFirstLong";
			}
		} 

	} else if (theStyle == "Last") {
		// ['LNAB','CLN','Long','CAPS'];
		if (currentMatrix.settings.NameFormat == "LNAB") {
			if (thePerson.LastNameAtBirth) {
				theObj.name = thePerson.LastNameAtBirth;
			} else {
				theObj.name = "PrivateLastLNAB";
			}
		} else if (currentMatrix.settings.NameFormat == "CLN" || currentMatrix.settings.NameFormat == "Long") {
			if (thePerson.LastNameCurrent) {
				theObj.name = thePerson.LastNameCurrent;
			} else {
				theObj.name = "PrivateLast";
			}		
		}
		if (currentMatrix.settings.LastNameAllCaps == true) {
			theObj.name = theObj.name.replace( thePerson.LastNameAtBirth , thePerson.LastNameAtBirth.toUpperCase() ).replace( thePerson.LastNameCurrent , thePerson.LastNameCurrent.toUpperCase() )
		}

	} else if (theStyle == "ABC") {
		// ['LNAB','CLN','Long','CAPS'];
		let nameParts = thePerson.LongNamePrivate.replace("(","").replace(")","").split(" ");
		let inits = "";
		for (var i = 0; i < nameParts.length; i++) {
			if (nameParts[i] && nameParts[i] > "" && nameParts[i].length > 0) {
				inits += nameParts[i][0];
			}
		}
		theObj.name = inits;
		theObj.width = 50;
	}

	return theObj;

// 	if (thePerson && thePerson.RealName && thePerson.LastNameAtBirth){
  //   if (theStyle == "Full" || theStyle == "SpaceBRs" ){
  //     displayName = thePerson.RealName + "<BR/>" + thePerson.LastNameAtBirth;
  //   } else if (theStyle == "First"){
  //     displayName = thePerson.RealName ;
  //   } else if (theStyle == "Last"){
  //     displayName =  thePerson.LastNameAtBirth;
  //   } else if (theStyle == "ABC"){
  //     displayName = thePerson.RealName[0] + thePerson.LastNameAtBirth[0];
  //     personWidth = 50;
  //     // theX = Math.max(0, theX - 33);
  //   } else {
  //     displayName = thePerson.RealName[0] + thePerson.LastNameAtBirth[0];
  //     personWidth = 50;
  //   }
  // } else if (thePerson && thePerson.RealName && theStyle == "SpaceBRs"){
  //     displayName = thePerson.RealName.replace(" ","<BR/>");
  // } else {
  //   displayName = thePerson.RealName + "<BR/>" + thePerson.LastNameAtBirth;
  // }

  // if (theStyle == "Living" && thePerson.IsLiving) {
  //   displayName = "Living";
  //   personWidth = 75;
  //   theX = Math.max(0, theX + 10);
  // }
}

function getDisplayNameForTesterOrAncestor(Name, LNAB, IsLiving) {
	// console.log("getDisplayNameForTesterOrAncestor",Name, LNAB, IsLiving);
	let firstName = Name.replace(LNAB,"").trim();
	let lastName = LNAB;
	let bracketName = "";
	let postBracketName = "";
	let NameCopy = Name;
	if (Name.indexOf("(") > -1) {
		bracketName = Name.substring( Name.indexOf("(") + 1 , Name.indexOf(")")).trim();
		postBracketName = Name.substring(Name.indexOf(")") + 1).trim();
		firstName = firstName.replace(bracketName,"").replace(postBracketName,"").replace("(","").replace(")","").trim();
	}

	if (currentMatrix.settings.LastNameAllCaps == true) {
		lastName = lastName.toUpperCase();
		bracketName = bracketName.toUpperCase();
		postBracketName = postBracketName.toUpperCase();
		NameCopy = Name.toUpperCase();
	}

	if (IsLiving == true) {
		if (currentMatrix.settings.LivingNames == "Living") {
			return "Living";
		} else if (currentMatrix.settings.LivingNames == "First") {
			return firstName;
		} else if (currentMatrix.settings.LivingNames == "Last") {
			if (currentMatrix.settings.NameFormat == "LNAB") {
				return lastName; 
			} else {
				return NameCopy.replace(firstName,"").replace(firstName.toUpperCase(),"").trim();
			}
		} else if (currentMatrix.settings.LivingNames == "ABC") {
			let nameParts = Name.replace("(","").replace(")","").split(" ");
			let inits = "";
			for (var i = 0; i < nameParts.length; i++) {
				if (nameParts[i] && nameParts[i] > "" && nameParts[i].length > 0) {
					inits += nameParts[i][0];
				}
			}
			return inits;
		}

	}

	// USE FULL DISPLAY NAME - either Is Living with Display Full Name option selected, or, is NOT living, so no need for privacy
	if (currentMatrix.settings.NameFormat == "LNAB") {
		return firstName + " " + lastName; 
	} else {
		return firstName + " " + NameCopy.replace(firstName,"").replace(firstName.toUpperCase(),"").trim();
	}

}


function createPersonForSVG(thePerson, theX, theY, ahnNum, theStyle = "Full", showDates, personType = "", extraInfo = "") {
  // console.log("createPersonForSVG", thePerson.Id, {theStyle}, personType);
  let displayName = "*";
  let personWidth = 100;
  let personColour = "green";
  let thePersonID = -1;
  if (thePerson && thePerson.Id && thePerson.Id > "") {
    thePersonID = thePerson.Id;
  }

	// 1. Full Name
	// 2. First Names only
	// 3. Living people: Last Names only
	// 4. Living people: Initials only
	// 5. Living people: 'Living'

	if (!thePerson.IsLiving && thePerson.Id[0] == "T") {
		let thisTesterIndex = currentMatrix.testerCrossReference[thePerson.Id].i;
		thePerson.IsLiving = currentMatrix.details.testerList[thisTesterIndex].testerLiving;
	}

  if (thePerson.IsLiving == true){
  	theStyle = currentMatrix.settings.LivingNames;   
  }


  if (ahnNum % 2 == 0) {
    personColour = "blue";
  } else if (ahnNum > 1) {
    personColour = "red";
  } else if (ahnNum == 1) {
    if (thePerson.Gender && thePerson.Gender == "Male") {
        personColour = "blue";
    } else if (thePerson.Gender && thePerson.Gender == "Female") {
        personColour = "red";
    }
    if (theStyle == "ABC") {
      // theX = Math.max(0, theX - 33);
    }
    // theStyle = "Full";
  }

  if (thePerson && thePerson.Gender && thePerson.Gender.length > 0) {
    if (thePerson.Gender && thePerson.Gender[0] == "M") {
        personColour = "blue";
    } else if (thePerson.Gender && thePerson.Gender[0] == "F") {
        personColour = "red";
    }
  }

  let displayNameObject = getDisplayNameObject(thePerson,theStyle, personWidth);
  displayName = displayNameObject.name;
  personWidth = displayNameObject.width;

  // console.log({displayNameObject})

  displayName = "<B>" + displayName + "</B>";
  if (showDates == true) {
    if (thePerson && (thePerson.BirthDate || thePerson.DeathDate)){

      displayName += "<BR/>";

      if (theStyle == "ABC"){
          personWidth = 50;
        }

      if (thePerson.BirthDate && thePerson.DeathDate && thePerson.BirthDate.length >=4 && thePerson.DeathDate.length >=4){
        let BirthYear = thePerson.BirthDate.substring(0,4);
        let DeathYear = thePerson.DeathDate.substring(0,4);
        if (BirthYear == "0000" && DeathYear == "0000") {
          displayName += "?";
        } else if (BirthYear == "0000" ) {
          displayName += "? - " + DeathYear;
        } else if (DeathYear == "0000" ) {
          displayName += BirthYear + "- ?";
        } else {
          displayName += BirthYear + "-" + DeathYear;
        }

      } else if (thePerson.BirthDate && thePerson.BirthDate.length >=4 ){
        let BirthYear = thePerson.BirthDate.substring(0,4);
        
        if (BirthYear == "0000") {
          displayName += "?";
        } else {
          displayName += "b. " + BirthYear ;
        }
      } else if (thePerson.DeathDate && thePerson.DeathDate.length >=4 ){
        
        let DeathYear = thePerson.DeathDate.substring(0,4);
        if (DeathYear == "0000" ) {
          displayName +=  "?";
        } else {
          displayName +=  "d. " + DeathYear;
        }
      } else {
        displayName += "?";
      }



    }
  }

  // if (extraInfo > "") {
  	displayName += extraInfo;
  // }

  let boxColour = "white";
  if (personType == "ancestor") {
    boxColour = "lightgoldenrodyellow";
  } else if (personType == "tester") {
    boxColour = "LightCyan";
  }

  let eyeImageCode = "";
  if (personType == "tester" && currentMatrix.currentModeNum == 10) {
    eyeImageCode = `<img id=testerEye` + thePersonID + ` src="/apps/clarke11007/pix/ggDNAmatrix/eyeOpen.png" width="20px" style="float:right;" onclick="toggleTesterEye('` + thePersonID + `');">`;
    // console.log("toggleTester EyeMakeup:" , thePersonID, thePeopleList[thePersonID]['eyeOpen']);
    if (thePeopleList[thePersonID]['eyeOpen'] == false) {
      eyeImageCode = eyeImageCode.replace("Open","Closed");
    } else {
      thePeopleList[thePersonID]['eyeOpen'] = true;
    }
  }

  let thePersonSVG = `<g id="gPerson` + thePersonID + "-" + ahnNum + `" class="person ancestor" transform="translate(` + theX + "," + theY + `)">
                        <foreignObject id="foreignObj` + thePersonID + "-" + ahnNum + `" width="` + personWidth + `" height="50" x="0" y="-16" style="overflow: visible;">
                          <div> ` + eyeImageCode + `
                            <div onclick='showPersonPopup("` + thePersonID + `");' id="wedgeBoxFor`+ ahnNum +`" class="box staticPosition" style="background-color: ` + boxColour + ` ; text-align:center;  border:1; cursor:pointer; padding: 0px; border: ` + personColour + ` solid 2px; border-radius:15px;" title="Click to show/hide Person Pop-up">
                              <div id="nameDivFor`+ ahnNum +`" class="name fontArial" style="font-size: 14px;">` + displayName + `</div>
                            </div>
                          </div>
                        </foreignObject></g>`;

  // console.log("Creating Person SVG:", displayName , theStyle, "for", thePerson);
  return thePersonSVG;
}

function toggleTesterEye ( ID ) {
  // console.log("toggleTesterEye", ID);
  let eyeIMG = document.getElementById("testerEye" + ID);
  let thePerson = thePeopleList[ID];
  if (eyeIMG) {
    if (eyeIMG.src.indexOf("Open") > -1) {
      eyeIMG.src = eyeIMG.src.replace("Open","Closed");
      if (thePerson) {
        thePerson['eyeOpen'] = false;
      }
    } else {
      eyeIMG.src = eyeIMG.src.replace("Closed","Open");
      if (thePerson) {
        thePerson['eyeOpen'] = true;
      }
    }
  }
  if (currentMatrix.currentModeNum == 10){
    toggleMode('toggleMode10');
  }
}

function isEyeOpen( ID ) {
  if (thePeopleList[ID] && thePeopleList[ID]['eyeOpen'] && thePeopleList[ID]['eyeOpen'] == true) {
    return true;
  } else {
    return false;
  }
}




function showPersonPopup(theID) {
  console.log("Popping up right now! :  #",theID);

  if (document.getElementById("mydiv").style.display && document.getElementById("mydiv").style.display == "revert" && theID == currentPersonPopup) {
    document.getElementById("mydiv").style.display = "none";
    return;
  }

  currentPersonPopup = theID;


  let isWikiTreer = false;
  if (thePeopleList[theID]) {
    isWikiTreer = true;
    if (theID[0] == "T" || theID[0] == "N" || theID[0] == "A") {
    	isWikiTreer = false;
    }
  } else {
    theID = "T" + theID;
  }
  if (thePeopleList[theID]) {

    console.log(thePeopleList[theID].RealName,thePeopleList[theID].LastNameAtBirth);


    if (thePeopleList[theID].PhotoData && thePeopleList[theID].PhotoData.url && thePeopleList[theID].PhotoData.url > "") {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com" + thePeopleList[theID].PhotoData.url;

    } else if (thePeopleList[theID].Gender) {
      if (thePeopleList[theID].Gender[0] == "M") {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com/images/icons/male.gif";
      } else if (thePeopleList[theID].Gender[0] == "F") {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com/images/icons/female.gif";
      } 
    } else {
        document.getElementById("popupDivIMG").src = "https://www.wikitree.com/images/icons/no-gender.gif";
      
    }

    let nameObj = getDisplayNameObject(thePeopleList[theID], "Full");
    nameObj.name = nameObj.name.replace(/<BR\/>/g,"");

    if (currentMatrix.testerCrossReference[theID]) {
    	let thisPopupTester = currentMatrix.details.testerList[ currentMatrix.testerCrossReference[theID].i ];
    	// person is a TESTER ...
    		nameObj.name = getDisplayNameForTesterOrAncestor(thisPopupTester.testerName, thisPopupTester.testerLNAB, thisPopupTester.testerLiving) ;//+ "\n[" + nameObj.name + "]";
    	// if (nameObj.name.toUpperCase() != thisPopupTester.testerName.toUpperCase()) {
    	// }
    } else if (currentMatrix.ancestorCrossReference[theID]) {
    	let thisPopupancestor = currentMatrix.details.ancestorList[ currentMatrix.ancestorCrossReference[theID].i ];
    	// person is a ancestor ...
    		nameObj.name = getDisplayNameForTesterOrAncestor(thisPopupancestor.ancestorName, thisPopupancestor.ancestorLNAB, thisPopupancestor.ancestorIsLiving);// + "\n[" + nameObj.name + "]";
    	// if (nameObj.name.toUpperCase() != thisPopupancestor.ancestorName.toUpperCase()) {
    	// }
    } else if (thePeopleList[theID].IsLiving == true) {
    		nameObj.name = getDisplayNameForTesterOrAncestor(thePeopleList[theID].ShortName, thePeopleList[theID].LastNameAtBirth, thePeopleList[theID].IsLiving);
    }

    let WTstd = //thePeopleList[theID].RealName + " "  + thePeopleList[theID].LastNameAtBirth;

    document.getElementById("popupDivNameAtag").innerText = nameObj.name; 

    let birthHTML = "<B>b. ";
    let deathHTML = "";

    let extraTestingHTML = "";

    // hide/show the Tree Apps icons based on whether a WikiTree Member or not
    $(".tree-links").map(function() { this.style.display = isWikiTreer == false ? "none" : "revert" ; });

    if (theID[0] == "O" || theID[0] == "T" || isWikiTreer == false) {
      console.log("THIS IS AN OTHER PERSON ... don't show any WIKITREE related stuff");
      document.getElementById("popupDivIMG").href = "";
      document.getElementById("popupDivWikiTreeID").innerText = "none";
      document.getElementById("popupDivNameAtag").href = "";
      document.getElementById("popupDivCopyButton").style.display = "none";
    } else {

        document.getElementById("popupDivCopyButton").style.display = "revert";

        document.getElementById("popupDivWikiTreeID").innerText = thePeopleList[theID].Name;
        document.getElementById("popupDivIMG").href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;
        document.getElementById("popupDivCopyButton").setAttribute("data-copy-text",thePeopleList[theID].Name);

        document.getElementById("popupDivNameAtag").href = "https://www.wikitree.com/wiki/"  + thePeopleList[theID].Name;
        

        let TreeAppsURLstarter = "https://www.wikitree.com/apps/"+WikiTree_UserName1+"#name="+thePeopleList[theID].Name+"&view=";

        let treeAppsList = ["fanchart","descendants","superbig"];
        for (var i = 0; i < treeAppsList.length; i++) {
          document.getElementById("popupDivURL4" + treeAppsList[i] ).href = TreeAppsURLstarter + treeAppsList[i];
        }

        
        let birthDateAdded = false;
        if (thePeopleList[theID].BirthDate && thePeopleList[theID].BirthDate > "") {
        	if (thePeopleList[theID].IsLiving && currentMatrix.settings.ShowLivingDates == false) {
        		// don't do anything
        	} else {
        		// ADD the Birth Date!
	          birthHTML += thePeopleList[theID].BirthDate;
	          birthDateAdded = true;
        	}
        } else if (thePeopleList[theID].BirthDateDecade && thePeopleList[theID].BirthDateDecade > "") {
        	if (thePeopleList[theID].IsLiving && currentMatrix.settings.ShowLivingDates == false) {
        		// don't do anything
        	} else {
        		// ADD the Birth Decade!
	          birthHTML += thePeopleList[theID].BirthDateDecade;
	          birthDateAdded = true;
	      }
        }

        birthHTML += "</B>";
        if (thePeopleList[theID].BirthLocation && thePeopleList[theID].BirthLocation > "") {
        	if (thePeopleList[theID].IsLiving && currentMatrix.settings.ShowLivingPlaces == false) {
        		// don't do anything
        	} else {
        		// ADD the Birth Location!
	          if (birthDateAdded) {
	            birthHTML += ", ";
	          }
	          birthHTML += thePeopleList[theID].BirthLocation;
	      }
        }


        
        let deathDateAdded = false;
        if (thePeopleList[theID].DeathDate && thePeopleList[theID].DeathDate > "") {
          deathHTML = "<B>d. " + thePeopleList[theID].DeathDate + "</B>";
          deathDateAdded = true;
        } else if (thePeopleList[theID].DeathDateDecade && thePeopleList[theID].DeathDateDecade > "") {
          deathHTML += "<B>d. " + thePeopleList[theID].DeathDateDecade+ "</B>";      
          deathDateAdded = true;
        }


        if (thePeopleList[theID].DeathLocation && thePeopleList[theID].DeathLocation > "") {
          if (deathDateAdded) {
            deathHTML += ", ";
          } else {
            deathHTML = "<B>d. </B>";
          }
          deathHTML += thePeopleList[theID].DeathLocation;
        }

        // SEARCH to see if this person is in fact a Tester

        // console.log("Checking for ID", theID);
        if (currentMatrix.testerCrossReference[theID] ) {
            // console.log("Checking for ID - inside if", theID);
          let theTesterI = currentMatrix.testerCrossReference[theID].i;
            // console.log("Checking for ID - inside if", theTesterI);
            // console.log("Checking for ID - inside if", currentMatrix.details.testerList[theTesterI]);
          if (currentMatrix.details.testerList[theTesterI] && currentMatrix.details.testerList[theTesterI].testerWTNum == theID) {
            // console.log("Checking for ID - inside the inside if", theID);              

              if (currentMatrix.details.testerList[theTesterI].testerHaploMT > "") {
                extraTestingHTML += "mtDNA Haplogroup: <SPAN style='color:red; font-weight:bold;'>" + currentMatrix.details.testerList[theTesterI].testerHaploMT + "</SPAN><BR/>";
              }
              if (currentMatrix.details.testerList[theTesterI].testerHaploY > "") {
                extraTestingHTML += "Y DNA Haplogroup: <SPAN style='color:blue; font-weight:bold;'>" + currentMatrix.details.testerList[theTesterI].testerHaploY + "</SPAN><BR/>";
              }

              let theKitNumsHTML = "";
              if (currentMatrix.details.testerList[theTesterI].testerGEDmatch > "") {
                theKitNumsHTML += "GEDmatch Kit #: <A target=_blank href='https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + currentMatrix.details.testerList[theTesterI].testerGEDmatch + "'>" + currentMatrix.details.testerList[theTesterI].testerGEDmatch + "</A><BR/>";
              }
              if (currentMatrix.details.testerList[theTesterI].testerMitoYmtKit > "") {
                theKitNumsHTML += "mitoYDNA.org mtDNA Kit #: <A target=_blank href='https://www.mitoydna.org/public/mtKit?MtyID=" + currentMatrix.details.testerList[theTesterI].testerMitoYmtKit + "'>" + currentMatrix.details.testerList[theTesterI].testerMitoYmtKit + "</A><BR/>";
              }
              if (currentMatrix.details.testerList[theTesterI].testerMitoYyKit > "") {
                theKitNumsHTML += "mitoYDNA.org yDNA Kit #: <A target=_blank href='https://www.mitoydna.org/public/YKit?MtyID=" + currentMatrix.details.testerList[theTesterI].testerMitoYyKit + "'>" + currentMatrix.details.testerList[theTesterI].testerMitoYyKit + "</A><BR/>";
              }

              if (extraTestingHTML > "" && theKitNumsHTML > "") { extraTestingHTML += "<BR>";}
              extraTestingHTML += theKitNumsHTML;

              extraTestingHTML += "<BR><label><input onclick='showRelatedWikiTreeTesters("+theID+");' type=checkbox id=showRelatedWikiTreeTestersCheckBox value=1>show related WikiTree Testers</label><BR><DIV id=showRelatedWikiTreeTestersDIV></DIV>";

              // extraTestingHTML += "<BR>dx: <input class=small id=TesterDX type=text size=5><BR>dy: <input class=small id=TesterDY type=text size=5><BR><button class=small onclick=updateDXDY(" + theID + ");>Update DX/DY</button>";

          }
        } else if (currentMatrix.ancestorCrossReference[theID] ) {
          console.log("ADD ANCESTOR INFO HERE !!!!", theID);
          let theAncestorI = currentMatrix.ancestorCrossReference[theID].i;
          let thisTestersAncestorMatches = currentMatrix.details.ancestorList[theAncestorI].testerMatches;
          let ancestorName = currentMatrix.details.ancestorList[theAncestorI].ancestorName;

          if (thisTestersAncestorMatches){


          for (var i = 0; i < thisTestersAncestorMatches.length; i++) {
            console.log("thisTestersAncestorMatches[i]", thisTestersAncestorMatches[i]);
            if (thisTestersAncestorMatches[i] && thisTestersAncestorMatches[i].length > 0) {

              for (var j = 0; j < thisTestersAncestorMatches[i].length; j++) {
                console.log("thisTestersAncestorMatches[i][j]", thisTestersAncestorMatches[i][j]);
                let ahnNum4Ancestor = thisTestersAncestorMatches[i][j];
                let testerNum = i;
                let testerName = currentMatrix.details.testerList[testerNum].testerName;
                if (ahnNum4Ancestor) {
                  extraTestingHTML +=  grandAhnNumRelationshipOf(ahnNum4Ancestor) + " of " + testerName  + "<BR/>";
                }

              }

            }

          }
        }

        extraTestingHTML += "<BR><label><input onclick='showRelatedWikiTreeTesters("+theID+");' type=checkbox id=showRelatedWikiTreeTestersCheckBox value=1>show related WikiTree Testers</label><BR><DIV id=showRelatedWikiTreeTestersDIV></DIV>";


      }
    }

	if (birthHTML == "<B>b. " + "</B>" || birthHTML == "<B>b. ") {
    	birthHTML = "";

    } else {
    	// console.log("birthHTML:*" + birthHTML + "*");
    }

    if (extraTestingHTML > "") { extraTestingHTML = "<HR>" + extraTestingHTML;}

    document.getElementById("popupDivVITALbirth").innerHTML = birthHTML;
    document.getElementById("popupDivVITALdeath").innerHTML = deathHTML;
    document.getElementById("popupDivDNAtestInfo").innerHTML = extraTestingHTML;

    document.getElementById("mydiv").style.display = "revert";
  }


}

function updateDXDY( theID ) {
  let TesterDX = 1.0 * document.getElementById("TesterDX").value;
  let TesterDY = 1.0 * document.getElementById("TesterDY").value;
  // console.log("Need to update the DX / DY for ", theID, TesterDX , TesterDY);

  let testerI = currentMatrix.testerCrossReference[theID].i;
  currentMatrix.details.testerList[testerI]["dx"] = TesterDX;
  currentMatrix.details.testerList[testerI]["dy"] = TesterDY;
}

async function showRelatedWikiTreeTesters( theID ){
  let doShow = document.getElementById("showRelatedWikiTreeTestersCheckBox").checked;
  console.log("Time to showRelatedWikiTreeTesters for ", theID, " : " , doShow);

  if (!doShow) {
    // document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = "" ;
    document.getElementById("showRelatedWikiTreeTestersDIV").style.display = "none" ;
    return;
  }

  document.getElementById("showRelatedWikiTreeTestersDIV").style.display = "revert" ;
  if(thePeopleList[theID] && thePeopleList[theID]['RelatedWikiTreersHTML'] && thePeopleList[theID]['RelatedWikiTreersHTML'] > "") {
    document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = thePeopleList[theID]['RelatedWikiTreersHTML'] ;
    return;
  }

  let theObj = await getDNAtestsArrayObject(theID);
  // console.log(theObj);

  let theDIVhtml = "";
  if (theObj.auDNAnum > 0) {
      theDIVhtml  += "<B>auDNA Relatives</B><BR>" + theObj.auDNATestsList;
  }
  if (theObj.mtDNAnum > 0) {
      theDIVhtml  += "<B>mtDNA Relatives</B><BR>" + theObj.mtDNATestsList;
  }
  if (theObj.yDNAnum > 0) {
      theDIVhtml  += "<B>Y DNA Relatives</B><BR>" + theObj.yDNATestsList;
  }

  if (theDIVhtml > "") {
    document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = "<HR>" + theDIVhtml;
  } else {
    document.getElementById("showRelatedWikiTreeTestersDIV").innerHTML = "" ;
  }
}



function drawFullPedigree( testerNum , numGens, maxWidth) {
  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = maxWidth;
  let svgHeight = 900;
  let theStyle = "ABC";
  let theDirection = "NWNE";
  let showDates = document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  currentSettings.FullPedigree.numGens = numGens;
  currentSettings.FullPedigree.showDates = showDates;

  let doCondense = document.getElementById("condensePedigree").checked;

  for (var i = 0; i < document.getElementsByName("nameFormat").length; i++) {
    if (document.getElementsByName("nameFormat")[i].checked == true) {
      theStyle = document.getElementsByName("nameFormat")[i].value;
      break;
    }
  }

  currentSettings.FullPedigree.nameFormat = theStyle;

  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.FullPedigree.directionFormat = theDirection;

  if (theStyle == "ABC") {
    personWidth = 50;
    // if (showDates == true) {
    //   personWidth = 50;
    // }
  }

  let ahnenPositions = [];
  let peopleBubbleIDs = [];
  let missingPeopleList = [];
  let iToPosIntList = [];
  let posIntToIList = [];
  let connectingLinesCollection = [[]];

  // DRAWING THE PERSON BUBBLES
  for (var i = 1; i < 2**(numGens+1); i++) {
    let theIDnum = testerAhnentafels[testerNum][i];
    let genNum = Math.floor(Math.log2(i));
    let placeNum = i - 2**genNum;

    let posLeftRight = 0;

    
    connectingLinesCollection[i] = [];

    let placeNumDX = 0; // 0 = LEFT ALIGNED Pedigree Chart which is what we want if using ↑↗ Orientation (UpNE)
    if (theDirection == "NWNE") {
      placeNumDX = Math.max(0, 2**(numGens - 1 - genNum) - 0.5 );

    	// SETUP for Postion Integers for traditional 2 pronged V shaped pedigree
      for (var j = 1; j <= genNum; j++) {
	    	posLeftRight -= 2**(numGens - j);
	    }
	    posLeftRight += placeNum * 2 ** (numGens + 1 - genNum);


    } else if (theDirection == "NWUp") {
      placeNumDX = Math.max(0, 2**(numGens - genNum) - 1 );

      // SETUP for Position Integers (not using actual integers) for Matrilineal Pedigree using \|  Orientation (NWUp)    	
	    posLeftRight = 0 - ((2**genNum  - 1 - placeNum) * 2 ** (numGens + 1  - genNum) + genNum/10 );

    } else {
    	// SETUP for Position Integers (not using actual integers) for Patrilineal Pedigree using ↑↗ Orientation (UpNE)    	
	    posLeftRight = placeNum * 2 ** (numGens + 1  - genNum) + genNum/10 ;
    }

    iToPosIntList[i] = posLeftRight;
    posIntToIList[posLeftRight] = i;

    let theX = 10 + svgWidth * (placeNum ) / (2**(genNum)) + svgWidth * (placeNumDX ) / (2**(numGens));
    let theY = 50 + 100 * (numGens) - 100 * genNum;
    ahnenPositions[i] = {x:theX + personWidth/2 , y:theY};

    if (thePeopleList[theIDnum]){
        let thePerson = thePeopleList[theIDnum];
        // console.log( i, genNum, placeNum, thePerson.RealName + " " + thePerson.LastNameAtBirth, placeNumDX);
        fullPedigreeSVG += createPersonForSVG(thePerson, theX, theY, i , theStyle, showDates, "", " " + posLeftRight) ;
        peopleBubbleIDs[posLeftRight] = thePerson.Id + "-" + i;
      } else {
      	missingPeopleList.push(posLeftRight);
      }
  }

  // console.log({missingPeopleList}, {peopleBubbleIDs});

  // DRAWING the CONNECTING LINES (colour of the parent)
  for (var i = 1; i < 2**(numGens); i++) {
    let theIDnum_i = testerAhnentafels[testerNum][i];
    let theIDnum_2i = testerAhnentafels[testerNum][2*i];
    let theIDnum_2i1 = testerAhnentafels[testerNum][2*i+1];
    if (ahnenPositions[i] && ahnenPositions[2*i] && thePeopleList[theIDnum_i] && thePeopleList[theIDnum_2i]) {
      fullPedigreeLinesSVG += '<polyline id=lineFrom' + i + 'To' + (2*i) + ' points="'+ ahnenPositions[i].x + "," + ahnenPositions[i].y + " " + ahnenPositions[2*i].x + "," + ahnenPositions[2*i].y +'" fill="blue" stroke="blue"></polyline>';
      connectingLinesCollection[i].push('lineFrom' + i + 'To' + (2*i));
      connectingLinesCollection[2*i].push('lineFrom' + i + 'To' + (2*i));
      // connectingLinesCollection[iToPosIntList[2*i]].push('lineFrom' + i + 'To' + (2*i));
    }
    if (ahnenPositions[i] && ahnenPositions[2*i + 1] && thePeopleList[theIDnum_i] && thePeopleList[theIDnum_2i1]) {
      fullPedigreeLinesSVG += '<polyline id=lineFrom' + i + 'To' + (2*i + 1) + ' points="'+ ahnenPositions[i].x + "," + ahnenPositions[i].y + " " + ahnenPositions[2*i + 1].x + "," + ahnenPositions[2*i + 1].y +'" fill="red" stroke="red"></polyline>';
      connectingLinesCollection[i].push('lineFrom' + i + 'To' + (2*i + 1));
      connectingLinesCollection[2*i + 1].push('lineFrom' + i + 'To' + (2*i + 1));
    }
  }

  document.getElementById("mainDisplaySVG").innerHTML = fullPedigreeLinesSVG + fullPedigreeSVG;

  if (doCondense){
  	let leftShift = 0;
  	let rightShift = 0;
  	let minX = -999;
  	let maxX = -999;

    for (var m = 0; m < missingPeopleList.length; m++) {
    		let thisMiss = missingPeopleList[m];
    		for (var s in peopleBubbleIDs) {
    		if (thisMiss > 0 && s > thisMiss) {
    			// for (var s = thisMiss + 1;  s < 2**(numGens); s++) {
    				if (peopleBubbleIDs[s]) {
    					let thisSlider = document.getElementById("gPerson" + peopleBubbleIDs[s]);
    					console.log("SLIDE " + s + " back 1 because of thisMiss ", thisMiss, thisSlider);
    					translateSVGobject(thisSlider, 0 - personWidth/2, 0);
    					// console.log({newXY})
    					bendConnectingLines(connectingLinesCollection,posIntToIList[s], 0 - personWidth/2);
    					// rightShift += 0 - personWidth/2;
    					// if (minX == -999) {
    					// 	minX = newXY.x;
    					// } else {
    					// 	minX = Math.min(minX, newXY.x);
    					// }
    				}
  
    			}
    		 else if (thisMiss < 0 && s < thisMiss) {
    			// for (var s = thisMiss - 1;  s > 0 - 2**(numGens); s--) {
    				if (peopleBubbleIDs[s]) {
    					let thisSlider = document.getElementById("gPerson" + peopleBubbleIDs[s]);
    					console.log("SLIDE " + s + " fwd 1 because of thisMiss ", thisMiss, thisSlider);
    					translateSVGobject(thisSlider, 0 + personWidth/2, 0);
    					// console.log({newXY})
    					bendConnectingLines(connectingLinesCollection,posIntToIList[s], 0 + personWidth/2);
    					// leftShift += 0 + personWidth/2;
    					// if (minX == -999) {
    					// 	minX = newXY.x;
    					// } else {
    					// 	minX = Math.min(minX, newXY.x);
    					// }
    				}
  
    			}
    		}
    }

    // if (leftShift > 0) {
    	let foundBubble = false;
    	// for (var s = 1 - 2**(numGens);  s < 2**(numGens); s++) {
    	for (var s in peopleBubbleIDs) {
  				if (peopleBubbleIDs[s]) {
  						let thisSlider = document.getElementById("gPerson" + peopleBubbleIDs[s]);
  						let newXY = translateSVGobject(thisSlider, 0 , 0);	
  						if (foundBubble == false) {
  							// console.log({newXY})
  							minX = newXY.x;
  							maxX = newXY.x;
  							foundBubble = true;
  						}
    					minX = Math.min(minX, newXY.x);
    					maxX = Math.max(maxX, newXY.x);
				}
			}

    	for (var s in peopleBubbleIDs) {
  				if (peopleBubbleIDs[s]) {
  						let thisSlider = document.getElementById("gPerson" + peopleBubbleIDs[s]);
    					translateSVGobject(thisSlider, 10 - minX, 0);
    					// console.log("SLIDE " + s + " back 1 because of thisMiss ", thisMiss, thisSlider);
    					bendConnectingLines(connectingLinesCollection,posIntToIList[s], 10 - minX);

  				}
    	}
    // }

    console.log("DONE: " , {leftShift}, {rightShift}, {minX}, {maxX} , {personWidth});

    document.getElementById("mainDisplaySVG").setAttribute("width", maxX - minX + 20 + personWidth);
  }
}

function translateSVGobject (object, dx, dy) {
	if (!object) {
		console.log("NO OBJECT EXISTS in call to translateSVGobject:", {object}, {dx},{dy});
		return;
	}
	let origTransform = object.getAttribute("transform");
	let startX = origTransform.indexOf("(");
  let endX = origTransform.indexOf(",");
  let endY = origTransform.indexOf(")");
  console.log(
      "Translation is : ",
      origTransform.substring(startX + 1, endX),
      " , ",
      origTransform.substring(endX + 1, endY)
  );
  let newX = 1.0 * origTransform.substring(startX + 1, endX) + dx;
  let newY = 1.0 * origTransform.substring(endX + 1, endY) + dy;
  let newTransform = "translate(" + newX + "," + newY + ")";
  object.setAttribute("transform", newTransform);  
  return {x:newX, y:newY};
}

function bendConnectingLines(linesList, i, dX=0, dY = 0) {
	console.log("Bend this lines:", {i}, linesList[i], dX);
	for (var j = 0; j < linesList[i].length; j++) {
		let thisLineID = linesList[i][j];
		let thisLine = document.getElementById(thisLineID);
		let thesePoints = thisLine.getAttribute("points");
		let fr = thisLineID.indexOf("From") + 4;
		let to = thisLineID.indexOf("To") ;
		let fromI = thisLineID.substring(fr,to);
	  let toI  = thisLineID.substring(to + 2);
	  console.log({i},{thisLineID},{fr},{to},{fromI},{toI}, "=", (fromI == i) ,(toI == i) );
	  let coords = thesePoints.split(" ");
	  if (fromI == i) {
	  	let theCoord = coords[0];
	  	let xy = theCoord.split(",");
	  	let newPoints = (1.0 * xy[0] + 1.0*dX) + "," + xy[1] + " " + coords[1];
	  	thisLine.setAttribute("points", newPoints);
	  	console.log("Bend the FROM" , thesePoints, newPoints);
	  } else if (toI == i) {
	  	let theCoord = coords[1];
	  	let xy = theCoord.split(",");
	  	let newPoints =  coords[0] + " " + (1.0 * xy[0] + 1.0*dX) + "," + xy[1] ;
	  	thisLine.setAttribute("points", newPoints);
	  	console.log("Bend the TO" , thesePoints, newPoints);
	  } else {
	  	console.log("WHATT??? Bend WHO ??");
	  }
	}
}

function drawSelectedPedigree( testerNum ) {
  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = 900; //maxWidth;
  let svgHeight = 900;
  let theStyle = "Full";
  let theDirection = "bottom";
  let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  currentSettings.SelectedPedigree.directionFormat = "bottom";
  


  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.SelectedPedigree.directionFormat = theDirection;

  let thisTestersAncestorMatches = currentMatrix.details.testerList[testerNum].ancestorMatches;
  let thisTestersAncestorMatchesNum = currentMatrix.details.testerList[testerNum].ancestorMatchesNum;

  if (currentSettings.SwapOrders[4].bottom.length == 0) {
    currentSettings.SwapOrders[4].bottom = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25];
  }

  let theAncestorOrderArray = currentSettings.SwapOrders[4].bottom;
  let buildingArrayToUse = [];

  console.log("drawSelectedPedigree:", currentMatrix.details.testerList[testerNum].testerName, {thisTestersAncestorMatchesNum},{thisTestersAncestorMatches});
  console.log({theAncestorOrderArray});

  if (thisTestersAncestorMatchesNum == 0) {
    console.log("WARNING WARNING = we have NO bananas here - nor any Ancestor Matches - what's going on?  I'm returning forthwith!");
    return;
  }
 
  let peoplePerLevel = [];
  let ahnenPaths = [];
  let ahnenPathwards = [];
  let uniquePeoplePerLevel = [];

  uniqueConnectors = [];

  // ESTABLISHING the PATHS of PEOPLE TO BE DISPLAYED

  // STEP 1 : Collect ALL of the various paths from the ONE TESTER to ALL OF THEIR SHARED ANCESTORS (possibly MULTIPLE per ancestor) PATHS OF CONNECTION

  for (var thisOrderedAhnNum = 0; thisOrderedAhnNum < thisTestersAncestorMatches.length; thisOrderedAhnNum++) {
    let theOrderedAhnNumToMatch = theAncestorOrderArray[thisOrderedAhnNum];
    let i = theOrderedAhnNumToMatch;
    // for (var i = 0; i < thisTestersAncestorMatches.length; i++) {
      // console.log("thisTestersAncestorMatches[i]", thisTestersAncestorMatches[i]);
      if (thisTestersAncestorMatches[i].length > 0) {


        for (var j = 0; j < thisTestersAncestorMatches[i].length; j++) {
          // console.log("thisTestersAncestorMatches[i][j]", thisTestersAncestorMatches[i][j]);
          let ahnNum4Ancestor = thisTestersAncestorMatches[i][j];
          if (ahnNum4Ancestor) {
            // console.log("GOING to go from DNA Tester # ",testerNum,"to Ancestor #",i,currentMatrix.details.ancestorList[i].ancestorName,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);
            console.log("GOING to go from DNA Tester # ",testerNum,"to Ancestor #",i,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);


            let currAhnNum = ahnNum4Ancestor;
            let currentPath = [ahnNum4Ancestor];
            let currentPathward = [ahnNum4Ancestor];
            let halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
            while (currAhnNum > 1) {
              currAhnNum = Math.floor(currAhnNum / 2);
              currentPath.unshift(currAhnNum);
              currentPathward.push(currAhnNum);

              let thisConnection = testerAhnentafels[testerNum][currAhnNum] + halfConnection;
              if (uniqueConnectors.indexOf(thisConnection) == -1){
                uniqueConnectors.push(thisConnection);
              }
              halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
            }

            // console.log("GOING to go like this: ", currentPath);
            ahnenPaths.push(currentPath);
            ahnenPathwards.push(currentPathward);

            if (buildingArrayToUse && buildingArrayToUse.indexOf(theOrderedAhnNumToMatch) == -1) {buildingArrayToUse.push(theOrderedAhnNumToMatch);}
          }
        }
      
    }
  }

  // in drawSelectedPedigree
  // BUILDING ARRAY only collects the USEFUL Ancestor numbers, and puts them in the key positions, then tacks on the others at the end
  for (var n = 0; n < 25; n++) {
    if (buildingArrayToUse && buildingArrayToUse.indexOf(n) == -1) {buildingArrayToUse.push(n);}
  }
  if (buildingArrayToUse) {
    currentSettings.SwapOrders[4].bottom = buildingArrayToUse;
    console.log({buildingArrayToUse});
  }


  // NOW, after STEP 1, there will be an array of ahnenPaths, which will go from 1 (DNAtester) to N (Shared Ancestor) (default BOTTOM aligned display)
  // and there will be a similar array of ahnenPathwards which will go in reverse order (alternative TOP aligned display)

  let theNumOfPaths = ahnenPaths.length;

  console.log({theDirection});
  console.log({ahnenPaths});
  console.log({ahnenPathwards});
  console.log({theNumOfPaths});



    // Assign either ahnenPaths or ahnenPathwards depending on which alignment has been chosen by the user (TOP or BOTTOM)
    let theAhnenPathsArrayToUse = ahnenPaths; // TOP default
    if (theDirection == "bottom") {
      theAhnenPathsArrayToUse = ahnenPathwards;
    }

  
  // STEP 2 : Convert the theAhnenPathsArrayToUse that we use from Ahnentafel #s to actual thePeopleList ID #s, so they represent actual people, not arbitrary placements
    let thePeoplePaths = [];

    for (var p = 0; p < theNumOfPaths; p++) {
      for (var i = 0; i < theAhnenPathsArrayToUse[p].length; i++) {
        let thisPersonID = testerAhnentafels[testerNum][theAhnenPathsArrayToUse[p][i]];
        if (i == 0) {
            thePeoplePaths[p] = [ thisPersonID ];
        } else {
            thePeoplePaths[p].push  ( thisPersonID );
        }
      }
    }

    console.log({thePeoplePaths});

    // STEPS 3 to 5 will take place in the next function 
    drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths , {testerNum:testerNum});
}    

function drawSelectedDescendancy( ancNum ) {
  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = 900; //maxWidth;
  let svgHeight = 900;
  let theStyle = "Full";
  let theDirection = "bottom";
  let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  // currentSettings.SelectedPedigree.directionFormat = "bottom";
  


  // for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
  //   if (document.getElementsByName("directionFormat")[i].checked == true) {
  //     theDirection = document.getElementsByName("directionFormat")[i].value;
  //     break;
  //   }
  // }

  // currentSettings.SelectedPedigree.directionFormat = theDirection;

  let thisTestersAncestorMatches = currentMatrix.details.ancestorList[ancNum].testerMatches;
  let thisTestersAncestorMatchesNum = currentMatrix.details.ancestorList[ancNum].testerMatchesNum;

  console.log("drawSelectedPedigree:", currentMatrix.details.ancestorList[ancNum].ancestorName, {thisTestersAncestorMatchesNum},{thisTestersAncestorMatches});

  if (thisTestersAncestorMatchesNum == 0) {
    console.log("WARNING WARNING = we have NO bananas here - nor any Ancestor Matches - what's going on?  I'm returning forthwith!");
    return;
  }
 
  let peoplePerLevel = [];
  let ahnenPaths = [];
  let ahnenPathwards = [];
  let testerForAhnens = [];
  let uniquePeoplePerLevel = [];

  uniqueConnectors = [];

  // ESTABLISHING the PATHS of PEOPLE TO BE DISPLAYED

  // STEP 1 : Collect ALL of the various paths from ALL TESTERS to the SELECTED SHARED ANCESTORS (possibly MULTIPLE per tester) PATHS OF CONNECTION

  for (var i = 0; i < thisTestersAncestorMatches.length; i++) {
    console.log("thisTestersAncestorMatches[i]", thisTestersAncestorMatches[i]);
    if (thisTestersAncestorMatches[i] && thisTestersAncestorMatches[i].length > 0) {

      for (var j = 0; j < thisTestersAncestorMatches[i].length; j++) {
        console.log("thisTestersAncestorMatches[i][j]", thisTestersAncestorMatches[i][j]);
        let ahnNum4Ancestor = thisTestersAncestorMatches[i][j];
        let testerNum = i;
        if (ahnNum4Ancestor) {
          // console.log("GOING to go from DNA Tester # ",testerNum,"to Ancester #",i,currentMatrix.details.ancestorList[i].ancestorName,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);
          console.log("GOING to go from DNA Tester # ",testerNum,"to Ancester #",i,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);


          let currAhnNum = ahnNum4Ancestor;
          let currentPath = [ahnNum4Ancestor];
          let currentPathward = [ahnNum4Ancestor];
          let halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
          while (currAhnNum > 1) {
            currAhnNum = Math.floor(currAhnNum / 2);
            currentPath.unshift(currAhnNum);
            currentPathward.push(currAhnNum);

            let thisConnection = testerAhnentafels[testerNum][currAhnNum] + halfConnection;
            if (uniqueConnectors.indexOf(thisConnection) == -1){
              uniqueConnectors.push(thisConnection);
            }
            halfConnection = "-" + testerAhnentafels[testerNum][currAhnNum];
          }

          console.log("GOING to go like this: ", currentPath);
          ahnenPaths.push(currentPath);
          ahnenPathwards.push(currentPathward);
          testerForAhnens.push(testerNum);
        }
      }
    }
  }

  // NOW, after STEP 1, there will be an array of ahnenPaths, which will go from 1 (DNAtester) to N (Shared Ancestor) (default BOTTOM aligned display)
  // and there will be a similar array of ahnenPathwards which will go in reverse order (alternative TOP aligned display)

  let theNumOfPaths = ahnenPaths.length;

  console.log({theDirection});
  console.log({ahnenPaths});
  console.log({ahnenPathwards});
  console.log({theNumOfPaths});



    // Assign either ahnenPaths or ahnenPathwards depending on which alignment has been chosen by the user (TOP or BOTTOM)
    let theAhnenPathsArrayToUse = ahnenPaths; // TOP default
    if (theDirection == "bottom") {
      theAhnenPathsArrayToUse = ahnenPathwards;
    }

    // STEP 2 : Convert the theAhnenPathsArrayToUse that we use from Ahnentafel #s to actual thePeopleList ID #s, so they represent actual people, not arbitrary placements

    let thePeoplePaths = [];

    for (var p = 0; p < theNumOfPaths; p++) {
      let testerNum = testerForAhnens[p];
      for (var i = 0; i < theAhnenPathsArrayToUse[p].length; i++) {
        let thisPersonID = testerAhnentafels[testerNum][theAhnenPathsArrayToUse[p][i]];
        if (i == 0) {
            thePeoplePaths[p] = [ thisPersonID ];
        } else {
            thePeoplePaths[p].push  ( thisPersonID );
        }
      }
    }

    console.log({thePeoplePaths});
  
    // STEPS 3 to 5 will take place in the next function 
    drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths , {ancNum:ancNum,theDirection:"bottom"});
}    

function drawAllConnectionsWithTesterInnerLinks() {
    drawAllConnections(true);
}

function drawAllConnections( includeTesterInnerLinks = false) {  

  updateLinksToSharedAncestors();

  let fullPedigreeSVG = "";
  let fullPedigreeLinesSVG = "";
  let svgWidth = 900; //maxWidth;
  let svgHeight = 900;
  let theStyle = "Full";
  let theDirection = "top";
  let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
  let personWidth = 100;

  
  for (var i = 0; i < document.getElementsByName("directionFormat").length; i++) {
    if (document.getElementsByName("directionFormat")[i].checked == true) {
      theDirection = document.getElementsByName("directionFormat")[i].value;
      break;
    }
  }

  currentSettings.SelectedPedigree.directionFormat = theDirection;

  let thisTestersAncestorMatches = [] ; //currentMatrix.details.ancestorList[ancNum].testerMatches;
  let thisTestersAncestorMatchesNum = 0 ; //currentMatrix.details.ancestorList[ancNum].testerMatchesNum;
  let testerForAhnens = [];
  console.log({theDirection});

  let maxAtoUse = currentMatrix.details.ancestorList.length;
  let maxTtoUse = currentMatrix.details.testerList.length;
  let orderArayToUse = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
  let orderTrayToUse = [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30];
  let buildingArayToUse = [];
  let buildingTrayToUse = [];

  let theMaxForVarToUse = Math.max(maxAtoUse, maxTtoUse);
  
 

  console.log({theMaxForVarToUse});
  uniqueConnectors = []; // RESET default - global variable

  // SETUP the orderArayToUse --> ORDER of the ANCESTORS - which are displayed and swappable in (testers at the) BOTTOM configuration
    if (currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom.length == 0) {
      currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom = orderArayToUse; // use default orderArayToUse if not defined yet
    } else {
      // use custom order if it is defined
      orderArayToUse = currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom;
    }

  // SETUP the orderTrayToUse --> ORDER of the TESTERS - which are displayed and swappable in (testers at the) TOP configuration
    if (currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection].length == 0) {
      currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection] = orderTrayToUse; // use default orderTrayToUse if not defined yet
    } else {
      // use custom order if it is defined
      orderTrayToUse = currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection];
    }
    
    console.log({orderArayToUse});
    console.log({orderTrayToUse});

 if (theMaxForVarToUse > orderArayToUse.length) {
  	for (var i = orderArayToUse.length; i <= theMaxForVarToUse; i++) {
  		orderArayToUse.push(i);
  	}
  }
  if (theMaxForVarToUse > orderTrayToUse.length) {
  	for (var i = orderTrayToUse.length; i <= theMaxForVarToUse; i++) {
  		orderTrayToUse.push(i);
  	}
  }
  
  // SETUP the Primary and Secondary Sort criteria
  // Default : "bottom" - sort by ANCESTORS then TESTERS ... 
  let primarySortNumMax = maxAtoUse;  
  let secondarySortNumMax = maxTtoUse;  

  let ahnenPaths = [];
  let ahnenPathwards = [];

  let ancestorIsAlsoDescendantTooArray = [];
  for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
    let foundParent = false;
    let iAncestorWTNum = currentMatrix.details.ancestorList[i].ancestorWTNum;
    for (var j = 0; j < currentMatrix.details.ancestorList.length; j++) {
    	let jAncestorWTNum = currentMatrix.details.ancestorList[j].ancestorWTNum;

      if (currentMatrix.details.ancestorList[i] && currentMatrix.details.ancestorList[j] && thePeopleList[ iAncestorWTNum ] &&  (thePeopleList[ iAncestorWTNum ].Father == jAncestorWTNum || thePeopleList[ iAncestorWTNum ].Mother == jAncestorWTNum) ) {
        foundParent = true;
        break;
      } else if (currentMatrix.details.ancestorList[i] && currentMatrix.details.ancestorList[j] && thePeopleList[ iAncestorWTNum ] &&  (thePeopleList[ iAncestorWTNum ].Father > "" && thePeopleList[ thePeopleList[ iAncestorWTNum ].Father ]) ) {
      	console.log("Should check into the FATHER of ",i, thePeopleList[ iAncestorWTNum ].Father);
      	let dadWTNum = thePeopleList[ iAncestorWTNum ].Father;
      	if (thePeopleList[ dadWTNum ].Father == jAncestorWTNum || thePeopleList[ dadWTNum ].Mother == jAncestorWTNum) {
	        foundParent = true;
	        break;
      	}
      } else if (currentMatrix.details.ancestorList[i] && currentMatrix.details.ancestorList[j] && thePeopleList[ iAncestorWTNum ] &&  (thePeopleList[ iAncestorWTNum ].Mother > "" && thePeopleList[ thePeopleList[ iAncestorWTNum ].Mother ]) ) {
      	console.log("Should check into the MOTHER of ",i, thePeopleList[ iAncestorWTNum ].Mother);
      	let momWTNum = thePeopleList[ iAncestorWTNum ].Mother;
      	if (thePeopleList[ momWTNum ].Father == jAncestorWTNum || thePeopleList[ momWTNum ].Mother == jAncestorWTNum) {
	        foundParent = true;
	        break;
      	}
      }
    }

    ancestorIsAlsoDescendantTooArray[i] = foundParent;
  }

  console.log({ancestorIsAlsoDescendantTooArray});
  
  // if (theDirection == "bottom") {

  console.log("Going to go through loop ", {theMaxForVarToUse},"times", {orderArayToUse},{orderTrayToUse});
    for (var thePrime = 0; thePrime < theMaxForVarToUse; thePrime++) {
    for (var theSecond = 0; theSecond < theMaxForVarToUse; theSecond++) {
      // DEFAULT  if (theDirection == "bottom")
      let aNum = orderArayToUse[thePrime];
      let tNum = orderTrayToUse[theSecond];

      if (theDirection == "top") {
        tNum = orderTrayToUse[thePrime];
        aNum = orderArayToUse[theSecond];
      }

      if (ancestorIsAlsoDescendantTooArray[aNum]) {
        continue; // SKIP this record, since we can get the same info from this ancestor's ancestor
      }

      // for (var tNum = 0; tNum < currentMatrix.details.testerList.length; tNum++) {
        if (currentMatrix.details.ancestorList[aNum] && currentMatrix.details.ancestorList[aNum].testerMatches[tNum] && currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length > 0) { 
          // A TESTER MATCH for THIS ANCESTOR exists - AND - the LENGTH > 0
          // So .... we have to CYCLE THROUGH this Array (could be / usually is of length 1, a single path, but COULD be multipaths to the same ancestor)         
            for (var i = 0; i < currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length; i++) {
              let ahnNum4Ancestor = currentMatrix.details.ancestorList[aNum].testerMatches[tNum][i];

              if (ahnNum4Ancestor && ahnNum4Ancestor > 1) {
                // Found a VALID match with a valid AhnenNumber Path

                // Let's make sure we record these A and T numbers in the Aray and Tray arrays
                if (buildingArayToUse.indexOf(aNum) == -1) {buildingArayToUse.push(aNum);}
                if (buildingTrayToUse.indexOf(tNum) == -1) {buildingTrayToUse.push(tNum);}

                console.log("GOING to go from DNA Tester # ",tNum,"to Ancester #",aNum,currentMatrix.details.ancestorList[aNum].ancestorName,"using route corresponding to Ahnentafel # ",ahnNum4Ancestor);
                
                let currAhnNum = ahnNum4Ancestor;  
                let currentPath = [ahnNum4Ancestor];
                let currentPathward = [ahnNum4Ancestor];

                let halfConnection = "-" + testerAhnentafels[tNum][currAhnNum];
                while (currAhnNum > 1) {
                  currAhnNum = Math.floor(currAhnNum / 2);
                  currentPath.unshift(currAhnNum);
                  currentPathward.push(currAhnNum);

                  let thisConnection = testerAhnentafels[tNum][currAhnNum] + halfConnection;
                  if (uniqueConnectors.indexOf(thisConnection) == -1){
                    uniqueConnectors.push(thisConnection);
                  }
                  halfConnection = "-" + testerAhnentafels[tNum][currAhnNum];
                }

                console.log("GOING to go like this: ", currentPath);
                ahnenPaths.push(currentPath);
                ahnenPathwards.push(currentPathward);
                testerForAhnens.push(tNum);
                
                thisTestersAncestorMatchesNum++;
              } // end if (ahnNum4Ancestor ..)


            } // end for (var i)
          } // end if (currentMatrix.details)

           
          
        } // end for theSecond
      } // end for thePrime
    

    // in drawAllConnections
    // BUILDING ARRAY only collects the USEFUL Ancestor numbers, and puts them in the key positions, then tacks on the others at the end
    for (var n = 0; n < 25; n++) {
      if (buildingArayToUse && buildingArayToUse.indexOf(n) == -1) {buildingArayToUse.push(n);}
      if (buildingTrayToUse && buildingTrayToUse.indexOf(n) == -1) {buildingTrayToUse.push(n);}
    }
    if (buildingArayToUse && theDirection == "bottom") {
      currentSettings.SwapOrders[currentMatrix.currentModeNum].bottom = buildingArayToUse;
      console.log({buildingArayToUse});
    }
    if (buildingTrayToUse && theDirection == "top") {
      currentSettings.SwapOrders[currentMatrix.currentModeNum].top = buildingTrayToUse;
      console.log({buildingTrayToUse});
    }


  // } else {
  //     for (var tNum = 0; tNum < currentMatrix.details.testerList.length; tNum++) {
  //       for (var aNum = 0; aNum < currentMatrix.details.ancestorList.length; aNum++) {
  //       if (currentMatrix.details.ancestorList[aNum].testerMatches[tNum] && currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length > 0) {
  //         if (!thisTestersAncestorMatches[tNum]) {
  //           console.log("using tNum = ", tNum);
  //           thisTestersAncestorMatches[tNum] = currentMatrix.details.ancestorList[aNum].testerMatches[tNum];
  //           thisTestersAncestorMatchesNum = currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length;
  //         } else {
  //           console.log("using tNum = ", tNum);
  //           for (var i = 0; i < currentMatrix.details.ancestorList[aNum].testerMatches[tNum].length; i++) {
  //             thisTestersAncestorMatches[tNum].push(currentMatrix.details.ancestorList[aNum].testerMatches[tNum][i]);
  //             thisTestersAncestorMatchesNum++;
  //           }
  //         }
  //         // let testerNum = i;
  //         // testerForAhnens.push(tNum);
  //       }
  //     }
  //   }

  // }

  console.log("FOUND ", thisTestersAncestorMatches.length, "matches");
  console.log("FOUND ", thisTestersAncestorMatchesNum, "matches");


  // console.log("drawSelectedPedigree:", currentMatrix.details.ancestorList[ancNum].ancestorName, {thisTestersAncestorMatchesNum},{thisTestersAncestorMatches});

  if (thisTestersAncestorMatchesNum == 0) {
    console.log("WARNING WARNING = we have NO bananas here - nor any Ancestor Matches - what's going on?  I'm returning forthwith!");
    return;
  }
 
  let peoplePerLevel = [];
  

  let uniquePeoplePerLevel = [];
  

  // ESTABLISHING the PATHS of PEOPLE TO BE DISPLAYED

  // NOW, after STEP 1, there will be an array of ahnenPaths, which will go from 1 (DNAtester) to N (Shared Ancestor) (default BOTTOM aligned display)
  // and there will be a similar array of ahnenPathwards which will go in reverse order (alternative TOP aligned display)

  let theNumOfPaths = ahnenPaths.length;

  console.log({theDirection});
  console.log({ahnenPaths});
  console.log({ahnenPathwards});
  console.log({theNumOfPaths});



    // Assign either ahnenPaths or ahnenPathwards depending on which alignment has been chosen by the user (TOP or BOTTOM)
    let theAhnenPathsArrayToUse = ahnenPaths; // TOP default
    if (theDirection == "bottom") {
      theAhnenPathsArrayToUse = ahnenPathwards;
    }

    // STEP 2 : Convert the theAhnenPathsArrayToUse that we use from Ahnentafel #s to actual thePeopleList ID #s, so they represent actual people, not arbitrary placements

    let thePeoplePaths = [];

    let maxNumInPaths = 0;
    for (var p = 0; p < theNumOfPaths; p++) {
      let testerNum = testerForAhnens[p];
      for (var i = 0; i < theAhnenPathsArrayToUse[p].length; i++) {
        let thisPersonID = testerAhnentafels[testerNum][theAhnenPathsArrayToUse[p][i]];
        if (i == 0) {
            thePeoplePaths[p] = [ thisPersonID ];
        } else {
            thePeoplePaths[p].push  ( thisPersonID );
        }
      }
        maxNumInPaths = Math.max(maxNumInPaths, thePeoplePaths[p].length);
    }

    console.log({maxNumInPaths});

     if (includeTesterInnerLinks == true /*&& theDirection == "bottom"*/) {
      // PAD OUT the People Paths so that the DNA Testers are ALL at the bottom
      for (var p = 0; p < theNumOfPaths; p++) {
        // console.log("check path length:", p, thePeoplePaths[p].length, " vs ", maxNumInPaths);
        if (thePeoplePaths[p].length < maxNumInPaths) {
          let currLength = thePeoplePaths[p].length;
          let endOfLine = thePeoplePaths[p][currLength - 1];
          for (var q = currLength - 1; q < maxNumInPaths - 1; q++) {
            // console.log("set # ",q," to -1");
            thePeoplePaths[p][q] = -1;
          }
          thePeoplePaths[p][maxNumInPaths - 1] = endOfLine;
          // console.log("set # ",(maxNumInPaths - 1)," to ",endOfLine);
        }
      }
    }


    // thePeoplePaths.sort();
    thePeoplePaths = sortArrayBySecondInCommand( thePeoplePaths ) ;

    console.log({thePeoplePaths});
  
    // STEPS 3 to 5 will take place in the next function 
    drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths , {includeTesterInnerLinks:includeTesterInnerLinks, theDirection:theDirection, maxNumInPaths:maxNumInPaths});

    if (includeTesterInnerLinks == false){
      document.getElementById("AllConnectionsH2").innerHTML = "All Connections from Shared Ancestors to DNA Testers";
    } else {
      document.getElementById("AllConnectionsH2").innerHTML = "The Genetic Genealogy DNA Matrix for<BR><B>" + currentMatrix.name + "</B>";
    }
    document.getElementById("demoDisplayImgTABLE").style.display = "none";
}    



function drawSelectedFamilyTreeFromAhnenPaths( thePeoplePaths, paramsObject ){
  console.log("drawSelectedFamilyTreeFromAhnenPaths",thePeoplePaths, paramsObject);
    let fullPedigreeSVG = "";
    let fullPedigreeLinesSVG = "";
    let fullPedigreeLabelsSVG= "";

    let svgWidth = 900; //maxWidth;
    let svgHeight = 900;
    let theStyle = "Full";  
    let showDates = true; //document.getElementById("showDatesCheckbox").checked ;
    let personWidth = 100;


    let testerNum = paramsObject.testerNum;
    let ancNum = paramsObject.ancNum;
    let includeTesterInnerLinks = paramsObject.includeTesterInnerLinks;
    let theDirection = paramsObject.theDirection;
    let maxNumInPaths = paramsObject.maxNumInPaths;

    let theNumOfPaths = thePeoplePaths.length;    
    let peoplePerLevel = [];    

    let rowBeforeIDplaceNums = {};
    let thisRowIDplaceNums = {};

    if (!maxNumInPaths){
      console.log("LOOKY HERE: ", {maxNumInPaths});
      maxNumInPaths = 0;
      for (var i = 0; i < thePeoplePaths.length; i++) {
        maxNumInPaths = Math.max(maxNumInPaths, thePeoplePaths[i].length);
      }
    } else {
      console.log("Look @ ", {maxNumInPaths});
      for (var i = 0; i < thePeoplePaths.length; i++) {
          console.log("Looks at this path: " , {i} , thePeoplePaths[i].length , thePeoplePaths[i] );
        if (maxNumInPaths < thePeoplePaths[i].length) {
          console.log("Looks like we have an EXTRA LONG path: " , {i} , thePeoplePaths[i] );
        }
      }
    }
  // STEP 3 : Goal 1 :  Assign each of the people to their own level, so we can see all the people at the same level

  // STEP 3 : Goal 2 :  Ensure that each unique person is only on ONE level (they can be on the same level multiple times, for now)
  //  ...     If there is a conflict, then move all occurrences to the HIGHER level 
  //  ...     - and - for the one(s) that had to be moved, adjust all of that level's subsequent entries higher

    console.log("Step 3 start", peoplePerLevel);

    for (var p = 0; p < theNumOfPaths; p++) {
      for (var i = 0; i < thePeoplePaths[p].length; i++) {
        // console.log("for p:",p,"i:",i, "length:", peoplePerLevel.length);
        let thisPersonID = thePeoplePaths[p][i];
        // Goal 2 :  Ensure that each unique person is only on ONE level (they can be on the same level multiple times, for now)
        // CHECK for thisPersonID in OTHER paths, to see if they exist at a higher plane than the current one (p)
        let maxLevelForThisPersonID = i;
        for (var q = 0; q < theNumOfPaths; q++) {
          let whereThisPersonID = thePeoplePaths[q].indexOf(thisPersonID);
          maxLevelForThisPersonID = Math.min(maxNumInPaths - 1, Math.max(maxLevelForThisPersonID, whereThisPersonID));
        }
        if (maxLevelForThisPersonID >= maxNumInPaths) {
          console.log("WARNING - DANGER DANGER WILL ROBINSON!", maxLevelForThisPersonID, ">=", maxNumInPaths);
        }
        if (maxLevelForThisPersonID > i && thisPersonID > -1) {
          // console.log("WE need to shift ", thisPersonID, " from level ",i, " to level",maxLevelForThisPersonID);
          let numUpShifts = maxLevelForThisPersonID - i;
          if (numUpShifts > 1) {
            // console.log({numUpShifts}, "BEFORE:", thePeoplePaths[p]);
          }
          for ( let upI = thePeoplePaths[p].length - 1 ; upI >= i; upI--) {
            thePeoplePaths[p][1.0 * upI + 1.0 * numUpShifts] = thePeoplePaths[p][upI];
          }
          for ( let negI = 0 ; negI < numUpShifts; negI++) {
            thePeoplePaths[p][i + negI] = -1;
          }

          if (numUpShifts > 1) {
            // console.log({numUpShifts}, "AFTER:", thePeoplePaths[p]);
          }
        }


        //  Goal 1 :  Assign each of the people to their own level, so we can see all the people at the same level
        if (!peoplePerLevel[i]) {
          // console.log("** for p:",p,"i:",i);
          peoplePerLevel[i] = [thePeoplePaths[p][i]];
        } else {
          // console.log("*** for p:",p,"i:",i);
          peoplePerLevel[i].push(thePeoplePaths[p][i]);
        }
      }
    }

    
      // console.log("Step 3 end peoplePerLevel.length = ", peoplePerLevel.length,peoplePerLevel);
      for (var x =  peoplePerLevel.length - 1; x >= maxNumInPaths; x--) {
        console.log("Need to get rid of extra level ",x,peoplePerLevel[x] );
        peoplePerLevel.pop();
      }

    // NOW, after STEP 3, there will be an array peoplePerLevel, with each level holding theNumOfPaths entries, all representing thePeopleList IDs (so real people IDs, not ahnenTafel #s)
    //  ... this way, we can compare the SAME person across paths, and  consolidate, or re-arrange if necessary


  // STEP 4 : Go though EACH Level, and determine how many unique people (or -1s) there are per level, and store that in the perfectPeoplePerLevel array

    let perfectPeoplePerLevel = []

    let maxNumPeopleAcross = 0;

  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);

    for (var p = 0; p < peoplePerLevel.length; p++) {
      perfectPeoplePerLevel[p] = []; // the collection of people to be displayed at this level ... starts off blank
      for (var i = 0; i < peoplePerLevel[p].length; i++) {
        // add all of the -1 placeholders so that spacing can be maintained
        // and add the first unique occurence of a real personID (when indexOf == -1)
        if (peoplePerLevel[p][i] == -1 || perfectPeoplePerLevel[p].indexOf(peoplePerLevel[p][i]) == -1) {
          perfectPeoplePerLevel[p].push(peoplePerLevel[p][i]);
        } 
      }

      maxNumPeopleAcross = Math.max(maxNumPeopleAcross, perfectPeoplePerLevel[p].length);
    }

    if (!perfectPeoplePerLevel[maxNumInPaths]) {
      // no issue, we haven't gone beyond our lmits
    } else {
      // ensure that there is NO ONE beyond the city limits !
       perfectPeoplePerLevel[maxNumInPaths] = [-1] ;
    }

  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);

  // STEP 4B - IF we are on the FULL GG DNA Matrix, then need to add the links BETWEEN Testers as well
    let testerInTree = [];
    let testerOrder = [];
    if (includeTesterInnerLinks == true /*&& theDirection == "bottom"*/) {
      console.log("LOOK OUT - FULL GG DNA matrix here!");

      let whereToLookForTester = maxNumInPaths - 1;
      if (theDirection == "top") {
        whereToLookForTester = 0;
      }

      console.log({perfectPeoplePerLevel});
      // console.log("currentMatrix.testerCrossReference",currentMatrix.testerCrossReference);

      for (var i = 0; i < perfectPeoplePerLevel[whereToLookForTester].length; i++) {

        let p =  perfectPeoplePerLevel[whereToLookForTester][i] ;

        console.log("Step 4B:",{i},{p})
        if (p == -1) {
          // skip over this placeholder value
        } else {
          	testerOrder.push(p);
          	if (currentMatrix.testerCrossReference[p] && currentMatrix.testerCrossReference[p].i){
	            testerInTree[ currentMatrix.testerCrossReference[p].i ] = true;
	        } else {
	        	// testerInTree[ currentMatrix.testerCrossReference[p].i ] = false;
	        }
        }
      }

      // console.log({testerOrder});
      // console.log({testerInTree});

    }
  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);
     console.log({maxNumPeopleAcross});
     let reachedMaxPeopleAcross = false;
     let currentNumAcross = 0;

  // STEP 4b : Consolidate multiple -1s in Row 1 into single -1s

    let tempRow1 = [];
    let prevPeep = -1;
    for (var p = 0; p < perfectPeoplePerLevel[0].length; p++) {
      let thisPeep = perfectPeoplePerLevel[0][p];
      
        if (thisPeep == prevPeep || thisPeep == -1) {
          // do nothing;
        } else {
          tempRow1.push(thisPeep);
          prevPeep = thisPeep;
        }
      
    }
    perfectPeoplePerLevel[0] = tempRow1;

   
  // STEP 5 : Go nuts and display this sucker !!!

  // console.log("peoplePerLevel.length = ", peoplePerLevel.length);
  // console.log("perfectPeoplePerLevel.length = ", perfectPeoplePerLevel.length);
  console.log({perfectPeoplePerLevel});

  svgWidth = Math.max(900, 200 * maxNumPeopleAcross + personWidth);
  svgHeight = 100 * perfectPeoplePerLevel.length + 50;

  document.getElementById("mainDisplaySVG").setAttribute("width" , svgWidth);
  document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight);
  // viewBox="-1096 -1096 2192 1246"
  personPositions = {};

  // for (row in  uniqueRowPlacer) {

  let maxY = 0;

  let newSwapOrder = [];
  for (var p = 0; p < perfectPeoplePerLevel.length; p++) { // OUTER LOOP - each ROW of the CHART
  	
		thisRowIDplaceNums = {};

    let numThisLevel = perfectPeoplePerLevel[p].length;
    let theLastX = -1;

    if (p==1 && newSwapOrder.length > 0) {
      currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection] = newSwapOrder;
    }

    let admittedPostMax = false;
    for (var i = 0; i < perfectPeoplePerLevel[p].length; i++) { // INNER LOOP - each PERSON in the ROW
      

      let theIDnum = perfectPeoplePerLevel[p][i];    
      let placeNum = i;


	    let placeNumDX = 0; // 0 = LEFT ALIGNED Pedigree Chart which is what we want if using ↑↗ Orientation (UpNE)
	    // if (theDirection == "NWNE") {
      placeNumDX = Math.max(0, (numThisLevel - 1 - i) - 0.5 );

      if (numThisLevel == 1) {
        placeNumDX = 0.5;
      } else if (numThisLevel == 2) {
        placeNumDX = 0.5;
      }
        placeNumDX = 0.5;
	    // } else if (theDirection == "NWUp") {
	    //   placeNumDX = Math.max(0, 2**(numGens - genNum) - 1 );
	    // }

	    let theX = svgWidth * (placeNum ) / (numThisLevel) + svgWidth * (placeNumDX ) / (numThisLevel) - personWidth/2;

	    if (reachedMaxPeopleAcross == true) {
	    	// do something with rowBeforeIDplaceNums & thisRowIDplaceNums
	    	for (var rowB4ID in  rowBeforeIDplaceNums) {
	    		// console.log("Search for index of " , theIDnum + "-" + rowB4ID, ":" , uniqueConnectors.indexOf(theIDnum + "-" + rowB4ID));
	    		if (uniqueConnectors.indexOf(theIDnum + "-" + rowB4ID) > -1) {
	    			// console.log("Found placeNum : ", rowBeforeIDplaceNums[rowB4ID]);
	    			placeNum = Math.max(i, rowBeforeIDplaceNums[rowB4ID]);
	    		}
	    	}
	    	theX = svgWidth * (placeNum ) / (maxNumPeopleAcross) + svgWidth * (placeNumDX ) / (maxNumPeopleAcross) - personWidth/2;
	    	// console.log("POST MAX WIDTH: 1st in this post Max Row is ", getDisplayNameObject(thePerson).name)
	    }

	    thisRowIDplaceNums[theIDnum] = placeNum;

	    let theY = 50 + 100 * (p) ;
	    maxY = Math.max(maxY, theY);
	    personPositions[theIDnum] = {x:theX + personWidth/2 , y:theY};

	    // if (theIDnum == 6921504 || theIDnum == "6921504") {
	      // console.log("I THINK WE ARE DISPLAYING MAGS HERE !!!!", personPositions[theIDnum], thePeopleList[theIDnum], currentMatrix.matrixID);
	    // }


    			if (thePeopleList[theIDnum] && theIDnum != 0 && theIDnum != -1){

        let thePerson = thePeopleList[theIDnum];
        let personType = getPersonType(theIDnum);
        if (theIDnum[0] == "T") {
          personType = "tester";
        }

        if (reachedMaxPeopleAcross == true && admittedPostMax == false) {
        	console.log("POST MAX WIDTH: 1st in this post Max Row is  @ ", {i}, getDisplayNameObject(thePerson).name)
        	admittedPostMax = true;
        }

        if (personType == "tester") {
          console.log("Tester:", thePerson.RealName , {i}, {p} , theX, theY);
          if (p > 0 && theDirection == "top") {
            // console.log("Tester: ** NEED TO DO SOMETHING HERE **"); // Testers would normally be in the top, where p==0, 
            // UNLESS they were Testers and Ancesors of Testers at the same time
            let thisMisplacedTesterNum = theIDnum; // Parent of a Tester (who is also a tester)
            let thisMisplacedTester = thePeopleList[thisMisplacedTesterNum];

            if (thisMisplacedTester){
              // console.log("Tester: ** DOING SOMETHING ... ", thisMisplacedTesterNum);
                for (var iTester = 0; iTester < testerOrder.length; iTester++) {
                   let thisTmpTesterNum = testerOrder[iTester]; // looking for a CHILD of the misplaced Tester
                   // console.log("Tester: checking ", iTester, thisTmpTesterNum, thePeopleList[thisTmpTesterNum]);
                   if (thePeopleList[thisTmpTesterNum] && thePeopleList[thisTmpTesterNum].Father && thePeopleList[thisTmpTesterNum].Father == thisMisplacedTesterNum) {
                      // thisTmpTesterNum is of a child of thisMisplacedTester ... so ... we need to bump the child up higher, and move Daddy into its position
                      theY = personPositions[thisTmpTesterNum].y;
                      theX = personPositions[thisTmpTesterNum].x - personWidth/2;
                      personPositions[theIDnum].y = theY;
                      //personPositions[thisTmpTesterNum].y -= 100;
                      // console.log("Tester: ** ....  HERE **");

                   }
                }
            }
          }
        }
        // console.log( p, i, {theIDnum}, theX, theY,  theStyle, showDates, personType, thePerson.RealName + " " + thePerson.LastNameAtBirth);
        let thePersonIDforNewPerson =  "gPerson" + thePerson.Id + "-";
        if (fullPedigreeSVG.indexOf(thePersonIDforNewPerson) > -1) {
        	console.log("WARNING WARNING - ALREADY EXISTS an SVG OBJECT FOR ", thePersonIDforNewPerson, thePerson);
        	tempSVG = fullPedigreeSVG;
        	let startRepeat = fullPedigreeSVG.indexOf(thePersonIDforNewPerson) - 7;
        	let endRepeat = fullPedigreeSVG.indexOf("/g>", startRepeat + 10) + 3;
        	console.log("DITCH THIS:",tempSVG.substring(startRepeat,endRepeat));
        	let cutOut = tempSVG.substring(startRepeat,endRepeat);
        	fullPedigreeSVG = tempSVG.replace(cutOut,"");
        }

        fullPedigreeSVG += createPersonForSVG(thePerson, theX, theY, i , theStyle, showDates, personType) ;

        // currentSettings.SwapOrders[currentMatrix.currentModeNum][theDirection]
        // console.log(currentMatrix.testerCrossReference);
        if (p == 0) {
          console.log("Top Level : ", p ,  i ,  theIDnum, thePerson.RealName, currentMatrix.testerCrossReference[theIDnum]);
          if (currentMatrix.testerCrossReference[theIDnum]) {
            newSwapOrder.push(currentMatrix.testerCrossReference[theIDnum].i);
          }
        }

        if (p == 0 && theLastX > -1) {
          let theYforSwapBtn = theY + (includeTesterInnerLinks == true && theDirection == "top" ? 15 : 0);
          
	        
           fullPedigreeSVG += "<foreignObject width=36 height=25 x=" + (personWidth/2 - 18 + (theLastX + theX)/2) + " y=" + theYforSwapBtn +">" + addSpecialButton( "swap", "swapTopPeeps",  i ) + "</foreignObject>";
        }

        theLastX = theX;
	     	}

	  } // END of the  // INNER LOOP - each PERSON in the ROW

    if (numThisLevel == maxNumPeopleAcross && reachedMaxPeopleAcross == false && includeTesterInnerLinks == false) {
    	reachedMaxPeopleAcross = true;
    	console.log("WE have NOW REACHED the MAX # PEOPLE ACROSS ! DefCon level ", {p})
    }
    rowBeforeIDplaceNums = thisRowIDplaceNums;

	} // END of the OUTER LOOP - each ROW of the CHART


  for (var i = 0; i < uniqueConnectors.length; i++) {
    let connectorParts = uniqueConnectors[i].split("-");

    if (personPositions[connectorParts[0]] && personPositions[connectorParts[1]]) {
      fullPedigreeLinesSVG += '<polyline points="'+ personPositions[connectorParts[0]].x + "," + personPositions[connectorParts[0]].y + " " + personPositions[connectorParts[1]].x + "," + personPositions[connectorParts[1]].y +'" fill="green" stroke="green"></polyline>';
    }

  }

  let postHMTLupdateTweaks = [];

  if (includeTesterInnerLinks == true  ) {
    // CHECK for Non-Connected Testers from the Tester List - and - if they exist - then add them to the end of the line.
    // ..... i.e. ... extra BLOBS 

    let blobX = 0;
    let blobY = maxY ;
    let blobTesters = [];

    if (theDirection == "top") {
      blobY = 50;
    }

    for (var tNum = 0; tNum < currentMatrix.details.testerList.length; tNum++) {
        let theIDnum = currentMatrix.details.testerList[tNum].testerWTNum;
        if (currentMatrix.details.testerList[tNum].testerType == "O") {
          // theIDnum = "O" + theIDnum;
          theIDnum = "T" + currentMatrix.details.testerList[tNum].testerID;
        }

        if (!personPositions[theIDnum]) {
          console.log("NEED TO ADD a BLOB for ", currentMatrix.details.testerList[tNum].testerName, {theIDnum},currentMatrix.details.testerList[tNum],personPositions[theIDnum]);

          svgWidth += 200;
          document.getElementById("mainDisplaySVG").setAttribute("width" , svgWidth);
          let theTesterInList = currentMatrix.details.testerList[tNum];
          blobTesters.push(theTesterInList);

          if (!thePeopleList[theIDnum] && theTesterInList.testerType == "O") {
            // create a record for this person:
            thePeopleList[theIDnum] = {
                RealName : theTesterInList.testerName ,
                LastNameAtBirth : "" ,
                Gender : theTesterInList.testerGender ,
                Id : theIDnum,
                IsLiving : theTesterInList.testerLiving ,      
             };            

          }

        } else {
          // otherwise ... this tNum is a tester who already has a personPosition, so let's find the max (x,y) of existing ones
          blobX = Math.max(blobX, personPositions[theIDnum].x);
          // blobY = Math.max(blobY, personPositions[theIDnum].y);
        }
    }

    console.log({blobTesters});
    console.log({testerOrder});
    console.log("createPersonForSVG - begin Blob Creation");
    for (var b = 0; b < blobTesters.length; b++) {
      let theBlob = blobTesters[b];
      let theIDnum = theBlob.testerWTNum;
      theBlob['childOfTester'] = -1;
      if (theBlob.testerType == "O") {
        theIDnum = "O" + theIDnum;
        theIDnum = "T" + theBlob.testerID;
        // testerOrder.push(theBlob.testerID);
      } else {
      }
      // testerOrder.push(theIDnum); // instead of doing it automatically here ... move it later
      let theX = blobX + 100 + 200*b;
      personPositions[theIDnum] = {x:theX + personWidth/2, y:blobY};
      let thePerson = thePeopleList[theIDnum];
      let personType = "tester";
      console.log({theIDnum}, {thePerson});
      if (thePerson){

        let testerI = currentMatrix.testerCrossReference[theIDnum].i;
        let TesterDX = 1.0 * currentMatrix.details.testerList[testerI]["dx"] ;
        let TesterDY = 1.0 * currentMatrix.details.testerList[testerI]["dy"];
        // if (theIDnum == 6921504  ) {
        //   console.log("ADJUST BLOB ?", TesterDX, TesterDY, {thePerson});
        // }

        TesterDY = 0;
        if (thePerson.Father && thePerson.Father  > 0 && personPositions[ thePerson.Father ] &&  personPositions[ thePerson.Father ].x) {
          theX = personPositions[ thePerson.Father ].x - personWidth/2;
          personPositions[theIDnum].x = personPositions[ thePerson.Father ].x;
          personPositions[theIDnum].y = blobY  + 160;
          TesterDY = 160;
          theBlob['childOfTester'] = thePerson.Father;
          thePerson['isChildOfTester'] = true;
          let whereIndex = testerOrder.indexOf(thePerson.Father);
          if (whereIndex > -1) {
            testerOrder.splice(whereIndex, 0 , theIDnum);
          }

          // fullPedigreeSVG += createPersonForSVG(thePerson, theX, blobY + TesterDY , b , "SpaceBRs", false, "tester") ;

        } else {
          testerOrder.push(theIDnum);

          let thePersonIDforNewPerson =  "gPerson" + thePerson.Id + "-";
	        if (fullPedigreeSVG.indexOf(thePersonIDforNewPerson) > -1) {
	        	console.log("WARNING WARNING - ALREADY EXISTS an SVG OBJECT FOR ", thePersonIDforNewPerson, thePerson);
	        	tempSVG = fullPedigreeSVG;
	        	let startRepeat = fullPedigreeSVG.indexOf(thePersonIDforNewPerson) - 7;
	        	let endRepeat = fullPedigreeSVG.indexOf("/g>", startRepeat + 10) + 3;
	        	console.log("DITCH THIS:",tempSVG.substring(startRepeat,endRepeat));
	        	let cutOut = tempSVG.substring(startRepeat,endRepeat);
	        	fullPedigreeSVG = tempSVG.replace(cutOut,"");
	        }
	        

          fullPedigreeSVG += createPersonForSVG(thePerson, theX, blobY   , b , "SpaceBRs", false, "tester") ;
        }


        // if (theIDnum == 6921504 && (TesterDX != 0 || TesterDY != 0)) {
        //   // personPositions[theIDnum] = {x:450, y:blobY + 240};
        //   personPositions[theIDnum].x =  blobY + TesterDX;
        //   personPositions[theIDnum].y =  blobY + TesterDY;
        //   fullPedigreeSVG += createPersonForSVG(thePerson, theX + TesterDX, blobY + TesterDY, b , "SpaceBRs", false, personType) ;
        // } else {

        // }
      } else {
        testerOrder.push(theIDnum);
      }

    }


    // =====================================
    // Arrange the existing testerOrder array into an ARRAY of Arrays
    // - each entry indicating a position in the line of Testers, [testerID]
    // - if there is a parent/child pair of testers on top of each other, that entry would have format [parentTesterID, childTesterID]
    // =====================================

    // IF we have the default view of Testers at the BOTTOM, then, we just have to look for the "isChildOfTester" entries immediately before their parents
    testerOrderArray = [];

    if (theDirection == "bottom") {
      for (var i = 0; i < testerOrder.length; i++) {
        if (thePeopleList[testerOrder[i]]["isChildOfTester"] && thePeopleList[testerOrder[i]]["isChildOfTester"] == true) {
          testerOrderArray.push( [ testerOrder[i+1], testerOrder[i] ]);
          i++;
        } else {
          testerOrderArray.push( [ testerOrder[i] ]);
        }
      }

      console.log({testerOrderArray});
    } else {
      for (var i = 0; i < testerOrder.length; i++) {
        if (thePeopleList[testerOrder[i]]["isChildOfTester"] && thePeopleList[testerOrder[i]]["isChildOfTester"] == true) {

          if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Father && thePeopleList[ testerOrder[i] ].Father > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Father]) {
            // the FATHER is a legit Tester - and the one who should be used for comparisons at this level.
            testerOrderArray.push( [ thePeopleList[ testerOrder[i] ].Father, testerOrder[i] ]);
            
          } else if (thePeopleList[ testerOrder[i] ] && thePeopleList[ testerOrder[i] ].Mother && thePeopleList[ testerOrder[i] ].Mother > "" && currentMatrix.testerCrossReference[thePeopleList[ testerOrder[i] ].Mother]) {
            // the MoTHER is a legit Tester - and the one who should be used for comparisons at this level.
            testerOrderArray.push( [ thePeopleList[ testerOrder[i] ].Mother, testerOrder[i] ]);
          } else {
            // couldn't find a parent .... NOTE: If we have a scenario where we have a grandparent / grandchild combo - that would fit here
            testerOrderArray.push( [ testerOrder[i] ]);
          }

         
        } else {
          
          testerOrderArray.push( [ testerOrder[i] ]);
        }
      }

      console.log({testerOrderArray});
    }
    


    // =====================================
    // Connect TESTERS who are SIDE BY EACH  (blue connectors)
    // =====================================

    let directionMultiplier = -1 ;
    if (theDirection == "bottom") {
      directionMultiplier = 1;
    }
    
    let lastMainTesterInOrder = 0;
    let currMainTesterInOrder = 0;
    let substituteIDsArray = [];
    let lastMainChildArray = [];

   
    lastMainTesterInOrder= 0
    for (var i = 1; i < testerOrderArray.length; i++) {
      // testerOrder[i]
      currMainTesterInOrder = i;

      let tester1ID = testerOrderArray[lastMainTesterInOrder][0];
      let tester2ID = testerOrderArray[currMainTesterInOrder][0];
  
      let thisPairsMatchesInfo = getThisPairsMatchesInfo( tester1ID, tester2ID, "centre");
      let lineColour = "blue";
      if (thisPairsMatchesInfo.lineWidth == 1) {
        lineColour = "lightgray";
      }     

      fullPedigreeLinesSVG += '<polyline points="'+ personPositions[tester1ID].x + "," + personPositions[tester1ID].y + " " + personPositions[tester2ID].x + "," + personPositions[tester2ID].y + '" fill="' + lineColour + '" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';

      if (!isEyeOpen(tester2ID)  || !isEyeOpen(tester1ID)  ) {
        // do not add match info
      } else {
        if (thisPairsMatchesInfo.lineWidth > 1){
          fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
        }
      }


      // OK - BEFORE we leave this combo, let's check to see if lastMainTesterInOrder had a Child (the one before)
      if (testerOrderArray[lastMainTesterInOrder].length > 1) {

        let possibleChildOfLastTesterID = testerOrderArray[lastMainTesterInOrder][1];
      
        if (possibleChildOfLastTesterID && thePeopleList[possibleChildOfLastTesterID] && thePeopleList[possibleChildOfLastTesterID]["isChildOfTester"] && thePeopleList[possibleChildOfLastTesterID]["isChildOfTester"] == true) {
          console.log("SHOULD WE ADD an EXTRA Note to the SIDE BY EACH?", thePeopleList[possibleChildOfLastTesterID]);
            let thisChildPairsMatchesInfo = getThisPairsMatchesInfo( possibleChildOfLastTesterID, tester2ID, "centre", 0,  true, true, personPositions[tester1ID].y + 20) ;
            if (thisChildPairsMatchesInfo.lineWidth > 1) {
              if (!isEyeOpen(tester2ID)  || !isEyeOpen(possibleChildOfLastTesterID)  ) {
                // do not add match info
              } else {
                fullPedigreeLabelsSVG += thisChildPairsMatchesInfo.matchSVG;
              }
            }
            
        }

      } else if (testerOrderArray[currMainTesterInOrder].length > 1) {

        let possibleChildOfCurrTesterID = testerOrderArray[currMainTesterInOrder][1];

        // if (theDirection == "top" && substituteIDsArray.indexOf(tester1ID) > -1) {
        //   possibleChildOfCurrTesterID = testerOrder[substituteIDsArray.indexOf(tester1ID)];
        // } else if (theDirection == "bottom" && lastMainTesterInOrder > 0 ) {
        //     possibleChildOfCurrTesterID = testerOrder[ lastMainTesterInOrder - 1];
        // }
        if (possibleChildOfCurrTesterID && thePeopleList[possibleChildOfCurrTesterID] && thePeopleList[possibleChildOfCurrTesterID]["isChildOfTester"] && thePeopleList[possibleChildOfCurrTesterID]["isChildOfTester"] == true) {
          console.log("SHOULD WE ADD an EXTRA Note to the SIDE BY EACH?", thePeopleList[possibleChildOfCurrTesterID]);
            let thisChildPairsMatchesInfo = getThisPairsMatchesInfo( possibleChildOfCurrTesterID, tester1ID, "centre", 0,  true, true, personPositions[tester1ID].y + 20) ;
            if (thisChildPairsMatchesInfo.lineWidth > 1) {
              if (!isEyeOpen(tester1ID)  || !isEyeOpen(possibleChildOfCurrTesterID)  ) {
                // do not add match info
              } else {
                fullPedigreeLabelsSVG += thisChildPairsMatchesInfo.matchSVG;
              }
            }
            
        }

      }

      lastMainTesterInOrder = currMainTesterInOrder;
    }

    // ======================================================
    // GO from the LEFT MOST TESTER to the PENULTIMATE TESTER
    // ======================================================

    let currDepth = 80 * directionMultiplier;
    let testerColours =  ['red','magenta','green','orange','indigo','lime','chocolate','teal', 'darkred','darkmagenta','darkgreen','darkorange','darkorchid','darkkhaki','darksalmon','darkslategrey'];
    let spacerXbetweenTesterDropLines = 20; // default spacing

    let currTesterClrNum = 0;

    lastMainTesterInOrder = 0;
    if (thePeopleList[testerOrder[0]]["isChildOfTester"] && thePeopleList[testerOrder[0]]["isChildOfTester"] == true) {
      lastMainTesterInOrder = -1;
    }

    if (testerOrder.length > 5) {
      spacerXbetweenTesterDropLines = personWidth / testerOrder.length;
    }


    // GO from the LEFT MOST TESTER to the PENULTIMATE TESTER 
    // i == index of left most Tester being compared in each comparison (getThisPairsMatchesInfo)
    // testerOrderArray[i] == an array of testers piled vertically at location i along the x-number line (as it were)
    // NORMALLY, there is only a value at testerOrderArray[i][0] - BUT - if that tester at [0] is the parent of a child who is also a tester, 
    // then there will be another tester to check at testerOrderArray[i][1]
    // SINCE we compare to the right, we only go to the penultimate value in the testerOrderArray
    for (var i = 0; i < testerOrderArray.length - 1; i++) {
      console.log("TESTER ORDER ", {i}, testerOrderArray[i], "position:", personPositions[testerOrderArray[i][0]]);

      let thisI = i; // in most cases this is just a substitution 
      let thisIpersonID = testerOrderArray[i][0];
      let theChildID = -1; // IF there is a Child of the Tester who is also a Tester (and thus stacked vertically in the GG Matrix), else use default of -1 (ie no child)
      let theParentID = thisIpersonID;  // The primary person - who is in the horizonal line with all the other Testers

      let numMatchesObject = {};

      // IF we have the PARENT of a CHILD TESTER, then we need to ADD that CHILD's SVG button PRONTO !!!
       if (testerOrderArray[i].length > 1) {
        theChildID = testerOrderArray[i][1];
        // let possibleChildOfLastTesterID = testerOrderArray[lastMainTesterInOrder][1];

        // if (theDirection == "bottom" &&  testerOrder[i-1] && thePeopleList[testerOrder[i-1]] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] == true) {
        console.log ("Tester: We have a CHILD OF TESTER", thePeopleList[theChildID], "child of ", thePeopleList[thisIpersonID], personPositions[theChildID]);
        let theChildPerson = thePeopleList[theChildID];
        
        numMatchesObject = numOfMatchesBetweenParentChildTesterOrderArray(i);
        let TesterDY = currDepth + 20 * directionMultiplier * (2 + numMatchesObject.numParentMatches + numMatchesObject.numChildMatches + 2*numMatchesObject.numBothMatches);
        personPositions[theChildID].y  = personPositions[theParentID].y + TesterDY+ 50;        

        console.log("personPositions[theChildID]  ", {theChildID}, personPositions[theChildID]);

        if (theDirection == "top") {
          // We need to update the position of the SVG button for the child after the fact - the child button already exists
          postHMTLupdateTweaks.push ( {type:"person", elemID:  theChildID} );

          TesterDY = currDepth + 20 * directionMultiplier * (2 + numMatchesObject.numParentMatches + numMatchesObject.numChildMatches + 2*numMatchesObject.numBothMatches) - 70;
          personPositions[theChildID].y  = personPositions[theParentID].y + TesterDY + 50;
          // console.log ("Tester: RATHER say ... we have a CHILD OF TESTER", thePeopleList[testerOrder[i-1]], "child of ", thePeopleList[thisIpersonID]);
        } else {
          // BUT ... if direction == "bottom", then the child button does NOT exist yet, and we have to create it
          fullPedigreeSVG += createPersonForSVG(theChildPerson, personPositions[theChildID].x - personWidth/2, personPositions[theChildID].y , 1 , "SpaceBRs", false, "tester") ;
        }

        // DRAW the SOLID BLUE LINE CONNECTING PARENT / CHILD
        // ==================================================
        let thisParentChildPairMatchInfo = getThisPairsMatchesInfo( theChildID, thisIpersonID, -40 - personWidth/2, 0,  true, false, personPositions[thisIpersonID].y + TesterDY/2, true) ;
        if (thisParentChildPairMatchInfo.lineWidth > 1) {
            fullPedigreeLabelsSVG += thisParentChildPairMatchInfo.matchSVG;
            fullPedigreeLinesSVG += '<polyline id=blueLine'+theParentID + 'to' + theChildID + ' points="'+ (personPositions[thisIpersonID].x  - personWidth/2 + 1) + "," + personPositions[thisIpersonID].y + " " + (personPositions[theChildID].x  - personWidth/2 + 1) + "," + personPositions[theChildID].y + '" fill="' + "blue" + '" stroke="' + "blue" + '" stroke-width=' + thisParentChildPairMatchInfo.lineWidth + '></polyline>';
        }

      }
        
      let lastPairsType = "AA";
      let thisPairsType = "AA";

      if (!isEyeOpen(thisIpersonID) ) {
        if (theChildID != -1) {
          if(!isEyeOpen(theChildID)) {
            continue; // if neither parent nor child have their eyes open, then we don't need to draw any lines connecting matches ... NEXT ...
          }
        } else {
          continue; // if main tester has their eyes shut, and no kid tester ... again ... NEXT ...
        }
      }

      let usedChildColours = false;

      		//  ===========================================
          // 	PARENT AND CHILD MATCHES HERE (POTENTIALLY) - SO - DRAW PARENT LINKS FIRST, THEN BOTH LINKS, THEN CHILD LINKS ... USE OBJECT RETURNED
          // 	let numMatchesObject = numOfMatchesBetweenParentChildTesterOrderArray(i); --> already calculated above
          //  ===========================================




      if (theChildID != -1) {
      	console.log({numMatchesObject});

      	let newTesterOrderForParentChildCombo = [];

      	for (var k = 0; k < numMatchesObject.listParentMatches.length ; k++) {
      		newTesterOrderForParentChildCombo.push ({ID:numMatchesObject.listParentMatches[k] , type:"P"});
      	}
      	for (var k = 0; k < numMatchesObject.listBothMatches.length ; k++) {
      		newTesterOrderForParentChildCombo.push ({ID:numMatchesObject.listBothMatches[k] , type:"B"});
      	}
      	for (var k = 0; k < numMatchesObject.listChildMatches.length ; k++) {
      		newTesterOrderForParentChildCombo.push ({ID:numMatchesObject.listChildMatches[k] , type:"C"});
      	}

      	console.log({newTesterOrderForParentChildCombo});
      		//  // GO through ALL Testers (singletons and parent/child combos) in testerOrderArray - starting 2 down from primary left comparator (since 1 over is already covered with blue line)
	       	//  // == ======= === ======= (========== === ======/===== ======) == ================ 
	      	//  for (var j = i + 2; j < testerOrderArray.length ; j++) {
	        
	        let startingDX = personWidth / (testerOrderArray.length - 2 - i);

	        let thisCurrDepth = currDepth;     

	       
	        // // AT position J - we have an array - could be a singleton testerOrderArray[j][0] 
	        // // - OR - could have a parent tester,  with child tester at testerOrderArray[j][1]
	        for (var j = 0; j < newTesterOrderForParentChildCombo.length; j++) {
	          thisCurrDepth = currDepth;   
	        //   // testerOrderArray[j][i]
	          startingDX += 2*j;

	          let thisNextPersonJ =  newTesterOrderForParentChildCombo[j].ID ; //testerOrderArray[j][whichT];
	          if (currentMatrix.testerCrossReference[thisNextPersonJ] && currentMatrix.testerCrossReference[thisNextPersonJ].WTID == "none" && thisNextPersonJ[0] != 'T') {
	          	thisNextPersonJ = 'T' + thisNextPersonJ;
	          }

	          let lineColour = testerColours[currTesterClrNum % (testerColours.length)];
	          let thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour);
	          if (thisPairsMatchesInfo.lineWidth == 1 ) {
	            lineColour = "lightgray";
	            thisPairsMatchesInfo.lineWidth = 1;
	          } 

	          console.log({j},{lineColour}, {thisNextPersonJ}, newTesterOrderForParentChildCombo[j].type);
	        
        let lineColourChild = testerColours[(currTesterClrNum+1) % (testerColours.length)];
        let thisChildsPairsMatchesInfo = getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth + 20);
        thisPairsType = (thisPairsMatchesInfo.lineWidth > 1 ? "B" :"-") + (thisChildsPairsMatchesInfo.lineWidth > 1 ? "R" :"-");
        // console.log({lastPairsType},{thisPairsType});

        // calculation designed (originally at least) to ensure extra spacing between pairs if needed.
        if ((theDirection == "bottom" && thisPairsType[0] == "B" && lastPairsType[1] == "R") || (theDirection == "top" && lastPairsType[0] == "B" && thisPairsType[1] == "R") || thisPairsType == "BR") {
          currDepth += 20 * directionMultiplier;
          thisCurrDepth = currDepth;
          thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour);
          thisChildsPairsMatchesInfo = getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth + 20);
        }
        

        if (isEyeOpen(thisIpersonID) && isEyeOpen(theChildID) && isEyeOpen(thisNextPersonJ) && thisPairsMatchesInfo.lineWidth > 1 && thisChildsPairsMatchesInfo.lineWidth > 1) {
          // usedChildColours = true;
          // ADDING the Connecting Line to the PARENT's connecting line & the DNA Match Info for the CHILD to the Tester in position J        
          if (theDirection == "top") {
            thisPairsMatchesInfo =        getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour, personPositions[thisIpersonID].y + thisCurrDepth + 20);
            thisChildsPairsMatchesInfo =  getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth  - 3);
          } else {
            thisChildsPairsMatchesInfo = getThisPairsMatchesInfo( theChildID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth,true, lineColourChild, personPositions[thisIpersonID].y + thisCurrDepth + 20 + 3);
          }


          fullPedigreeLabelsSVG += thisChildsPairsMatchesInfo.matchSVG;
          fullPedigreeLabelsSVG += thisChildsPairsMatchesInfo.match2SVG;

          if (whichT > 0) {
            // lineColourChild = "white";
          }
          // parent line
          // fullPedigreeLinesSVG += '<polyline points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[testerOrder[i - 1]].y ) + " " +
          // (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " "  + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>'; 
          // child line
         fullPedigreeLinesSVG += '<polyline id=connectingLine'+theChildID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[theChildID].y ) + " " +
          (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth + 3*directionMultiplier) + " "  +
          (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i + 3 )+ "," + (personPositions[thisNextPersonJ].y + thisCurrDepth + 3*directionMultiplier) + " " +
          (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i + 3 )+ "," + (personPositions[thisNextPersonJ].y ) +
           '" fill="none" stroke="' + lineColourChild + '" stroke-width=' + thisChildsPairsMatchesInfo.lineWidth + '></polyline>'; 

          if (whichT > 0) {
            postHMTLupdateTweaks.push ( {type:"line", ID1:  theChildID, ID2:thisNextPersonJ} );
          }

          currDepth += 5 * directionMultiplier;      
          lastPairsType = thisPairsType;      

        } else if (isEyeOpen(theChildID) && isEyeOpen(thisNextPersonJ) && thisChildsPairsMatchesInfo.lineWidth > 1) {
          // ADDING the Connecting Line & the DNA Match Info for the CHILD to the Tester in position J
          usedChildColours = true;
          if (whichT > 0) {
            // lineColourChild = "yellow";
          }
          fullPedigreeLabelsSVG += thisChildsPairsMatchesInfo.matchSVG;
          fullPedigreeLabelsSVG += thisChildsPairsMatchesInfo.match2SVG;
          fullPedigreeLinesSVG += '<polyline id=connectingLine'+theChildID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) ) + "," + (personPositions[theChildID].y ) + " " +
          (personPositions[theChildID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) ) + "," + (personPositions[theParentID].y + thisCurrDepth) + " "  +
          (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[theParentID].y + thisCurrDepth) + " " +
          (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisNextPersonJ].y ) +
           '" fill="none" stroke="' + lineColourChild + '" stroke-width=' + thisChildsPairsMatchesInfo.lineWidth + '></polyline>'; 
          currDepth += 20 * directionMultiplier;
          lastPairsType = thisPairsType;

          if (whichT > 0) {
            postHMTLupdateTweaks.push ( {type:"line", ID1:  theChildID, ID2:thisNextPersonJ} );
          }
        } else if (thisPairsMatchesInfo.lineWidth > 1) {  
          // currDepth += 5 * directionMultiplier;
        }

        lineColour = testerColours[currTesterClrNum % (testerColours.length)];
          if (isEyeOpen(thisIpersonID) && isEyeOpen(thisNextPersonJ) && thisPairsMatchesInfo.lineWidth > 1) {     
            
            if (whichT > 0) {
                // lineColour = "blue";
              }

            fullPedigreeLinesSVG += '<polyline id=connectingLine' + thisIpersonID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y ) + " " +
              (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " " + 
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " " +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisNextPersonJ].y ) + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';
            fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
            fullPedigreeLabelsSVG += thisPairsMatchesInfo.match2SVG;
    
            currDepth += 20 * directionMultiplier;
            lastPairsType = thisPairsType;

            if (whichT > 0) {
                postHMTLupdateTweaks.push ( {type:"line", ID1:  thisIpersonID, ID2:thisNextPersonJ} );
              }
          }

        }
      	// continue;

        
      }	else {	
      

       // GO through ALL Testers (singletons and parent/child combos) in testerOrderArray - starting 2 down from primary left comparator (since 1 over is already covered with blue line)
       // == ======= === ======= (========== === ======/===== ======) == ================ 
       for (var j = i + 2; j < testerOrderArray.length ; j++) {
        
        let startingDX = personWidth / (testerOrderArray.length - 2 - i);

        let thisCurrDepth = currDepth;     

        // if (i == 3 && currentMatrix.matrixID == 24) {
        //   thisCurrDepth = currDepth - 220;
        // }


        // AT position J - we have an array - could be a singleton testerOrderArray[j][0] 
        // - OR - could have a parent tester,  with child tester at testerOrderArray[j][1]
        for (var whichT = 0; whichT < testerOrderArray[j].length; whichT++) {
          thisCurrDepth = currDepth;   
          // testerOrderArray[j][i]
          startingDX += 2*whichT;

          let thisNextPersonJ = testerOrderArray[j][whichT];
          let lineColour = testerColours[currTesterClrNum % (testerColours.length)];
          let thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, thisNextPersonJ, personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth, true, lineColour);
          if (thisPairsMatchesInfo.lineWidth == 1 ) {
            lineColour = "lightgray";
            thisPairsMatchesInfo.lineWidth = 1;
          } 

          // if (testerOrder[i - 1] && thePeopleList[testerOrder[i - 1]] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] && thePeopleList[testerOrder[i-1]]["isChildOfTester"] == true) {

          
    
          // console.log("Added connection between ",i,j,thisIpersonID, testerOrder[j], lineColour);

          // if (2 > 1) {
          lineColour = testerColours[currTesterClrNum % (testerColours.length)];
          if (isEyeOpen(thisIpersonID) && isEyeOpen(thisNextPersonJ) && thisPairsMatchesInfo.lineWidth > 1) {     
            
            if (whichT > 0) {
                // lineColour = "blue";
              }

            fullPedigreeLinesSVG += '<polyline id=connectingLine' + thisIpersonID + 'to' + thisNextPersonJ + ' points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y ) + " " +
              (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " " + 
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisIpersonID].y + thisCurrDepth) + " " +
              (personPositions[thisNextPersonJ].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[thisNextPersonJ].y ) + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';
            fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
            fullPedigreeLabelsSVG += thisPairsMatchesInfo.match2SVG;
    
            currDepth += 20 * directionMultiplier;
            lastPairsType = thisPairsType;

            if (whichT > 0) {
                postHMTLupdateTweaks.push ( {type:"line", ID1:  thisIpersonID, ID2:thisNextPersonJ} );
              }
          }

          
        }
        
       } // end FOR LOOP going through all TESTERS for a SINGLETON TESTER (not a Parent and Child combo)
    	} // END IF ELSE STMT containing said LOOP, after having done an IF ( is Parent and Child combo)

      console.log("DONE loop ",{i},{thisI}, {thisIpersonID}, "isEyeOpen:", isEyeOpen(i) )  ;

      if (theChildID != -1) {
        console.log("Compare Y values for child: " , "parent Y:", personPositions[theParentID].y, {currDepth} ,{theChildID}, "childPosition:", personPositions[theChildID]);

      }

      /* if (theDirection == "top" ) {
          if (thisIpersonID != testerOrder[i]){
            let beginningOffset = 2;
            console.log("Bonus:",{i}, {thisIpersonID});
            thisIpersonID = testerOrder[i];

            for (var j = i + beginningOffset; j < testerOrder.length ; j++) {            
              let startingDX = personWidth / (testerOrder.length - 2 - i);

              let thisCurrDepth = currDepth;     

              let thisPairsMatchesInfo = getThisPairsMatchesInfo( thisIpersonID, testerOrder[j], personWidth/2 - spacerXbetweenTesterDropLines * (j - i) , thisCurrDepth);
              let lineColour = testerColours[(currTesterClrNum + 2) % (testerColours.length)];
              if (thisPairsMatchesInfo.lineWidth == 1) {
                lineColour = "lightgray";
              } 

              if ( thisPairsMatchesInfo.lineWidth > 1) {     
                    
                fullPedigreeLinesSVG += '<polyline points="'+ (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[thisIpersonID].y ) + " " +
                  (personPositions[thisIpersonID].x + personWidth/2 - spacerXbetweenTesterDropLines * (j - i) )+ "," + (personPositions[testerOrder[i]].y + thisCurrDepth) + " " + 
                  (personPositions[testerOrder[j]].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[testerOrder[j]].y + thisCurrDepth) + " " +
                  (personPositions[testerOrder[j]].x - personWidth/2 + spacerXbetweenTesterDropLines + spacerXbetweenTesterDropLines*i )+ "," + (personPositions[testerOrder[j]].y ) + '" fill="none" stroke="' + lineColour + '" stroke-width=' + thisPairsMatchesInfo.lineWidth + '></polyline>';
                fullPedigreeLabelsSVG += thisPairsMatchesInfo.matchSVG;
        
                currDepth += 20 * directionMultiplier;
              }
            }
            currTesterClrNum++;
          }
        }
       */

      lastMainTesterInOrder = i;
      currTesterClrNum++;
      if (usedChildColours == true) {
        currTesterClrNum++;
      }
    }


    if (theDirection == "top") {
      console.log({svgHeight}, {currDepth}, svgHeight - currDepth);
      // svgHeight = svgHeight - currDepth;
      let theViewBox = '0 ' + currDepth + ' '  + svgWidth + ' '  + (svgHeight + Math.abs(currDepth));
      // document.getElementById("mainDisplaySVG").setAttribute("width" , svgWidth);
      // document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight);
      document.getElementById("mainDisplaySVG").setAttribute("viewBox" , theViewBox);
      document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight + Math.abs(currDepth));
    } else {
      document.getElementById("mainDisplaySVG").removeAttribute("viewBox");
      document.getElementById("mainDisplaySVG").setAttribute("height" , svgHeight + currDepth);
    }
  }

  document.getElementById("mainDisplaySVG").innerHTML = fullPedigreeLinesSVG + fullPedigreeSVG + fullPedigreeLabelsSVG;

  console.log({postHMTLupdateTweaks});
  let theBigSVG = document.getElementById("mainDisplaySVG");
  console.log("post BIG SVG y" , theBigSVG.viewBox.baseVal.y);
  for (var pp = 0; pp < postHMTLupdateTweaks.length; pp++) {
    let thisTweak = postHMTLupdateTweaks[pp];
    if (thisTweak.type == "person"){
      let testerBtn = document.getElementById("gPerson" + thisTweak.elemID);
      let thisPos = personPositions[thisTweak.elemID];
      if (thisPos.y < theBigSVG.viewBox.baseVal.y) {
        thisPos.y = theBigSVG.viewBox.baseVal.y  + 15;
      }
      if (testerBtn && thisPos) {
        testerBtn.setAttribute("transform", "translate(" + (thisPos.x - personWidth/2) + "," + thisPos.y + ")");
      }
    } else if (thisTweak.type == "line"){ 
      let l = document.getElementById("connectingLine" + thisTweak.ID1 + "to" + thisTweak.ID2);
      let oldPts = l.getAttribute("points");
      let lastComma =  oldPts.lastIndexOf(",");
      let newYcoord = personPositions[thisTweak.ID2].y;
      console.log("replace ", oldPts, "w", newYcoord);
      l.setAttribute("points", oldPts.substring(0,lastComma) + "," + newYcoord);

    }
  }

  return;

}



function reDrawFullPedigree (dGenerations2Show) {
  let numGensInBBarSPAN = document.getElementById("numGensInBBar");
  let maxWidth = 900;
  // updateButtonBarIconsAndCounters("toggleMode3") ;

  if (!numGensInBBarSPAN) {
    return;
  }

  let currNumGens = 1.0 * numGensInBBarSPAN.innerText;
  if (dGenerations2Show == -1 && currNumGens > 3) {
    currNumGens -=  1;
  } else if (dGenerations2Show == 1) {
    currNumGens +=  1;
  }
  numGensInBBarSPAN.innerText =    currNumGens ;

  if (currNumGens > 3) {
    maxWidth = 900 * 2** (currNumGens - 3);

    if (document.getElementById("nameFormatCheckboxABC").checked == true) {
      maxWidth /= 2;
    }
  }

  let testerVal = document.getElementById("FullPedigreeSELECT").value;
  console.log("Here inside reDrawFullPedigree", {testerVal});

  if (testerVal == "") {
    document.getElementById("FullPedigreeNameH2").innerText = "* DEMO IMAGE BELOW *";
    document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    document.getElementById("demoDisplayIMG").style.display = "revert";
    document.getElementById("demoDisplayMessageSPAN").innerText = "";
    document.getElementById("mainDisplaySVG").innerHTML = "";
    document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
    document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
    //   demoDisplayIMG demoDisplayImgTABLE demoDisplayMessageSPAN
    //   mainDisplaySVG
  } else {
    currentSelectedDNAtester = testerVal;
    let theTester = currentMatrix.details.testerList[testerVal];
    console.log("Later inside reDrawFullPedigree", {theTester});
    document.getElementById("FullPedigreeNameH2").innerText = "Full Pedigree of " + theTester.testerName;
    document.getElementById("demoDisplayImgTABLE").style.display = "none";

    if (theTester.pedigreeReady == "never") {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This DNA Tester does not have a Pedigree entered in WikiTree to display.";
      document.getElementById("mainDisplaySVG").innerHTML = "";
      document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
      document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
      return;
    } else if (theTester.pedigreeReady == "notYet") {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerHTML = "The app is still loading the pedigree for this DNA Tester <BR>... please try again in a minute or so.";
      document.getElementById("mainDisplaySVG").innerHTML = "";
      document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
      document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
      return;
    } else {
      document.getElementById("demoDisplayMessageSPAN").innerHTML = "";
      document.getElementById("demoDisplayMessageSPAN").innerText = "";
      document.getElementById("mainDisplaySVG").setAttribute("width" , maxWidth);
      document.getElementById("mainDisplaySVG").setAttribute("height" , (currNumGens + 1) * 100);
      document.getElementById("mainDisplaySVG").innerHTML = '<polyline points="0,140 180,140 90,0 0,140" fill="red" stroke="red"></polyline>';
    }

  }


  if (testerVal > "") {
    console.log("Going to drawFullPedigree",{testerVal});
    drawFullPedigree(testerVal, currNumGens, maxWidth);
  }
  // numGensInBBar FullPedigreeNameH2 FullPedigreeSELECT

} 

function reDrawSelectPedigree (dGenerations2Show) {
  // updateButtonBarIconsAndCounters("toggleMode4") ;
  updateLinksToSharedAncestors();
  // let numGensInBBarSPAN = document.getElementById("numGensInBBar");
  let maxWidth = 900;

 
  let testerVal = document.getElementById("SelectPedigreeSELECT").value;

  document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
  document.getElementById("mainDisplaySVG").setAttribute("height" , 2);
  document.getElementById("demoDisplayMessageSPAN").innerText = "";
  document.getElementById("mainDisplaySVG").innerHTML = "";
  document.getElementById("demoDisplayImgTABLE").style.display = "none";
  document.getElementById("demoDisplayIMG").style.display = "none";

  if (testerVal =="") {
    document.getElementById("SelectPedigreeNameH2").innerText = "* DEMO IMAGE BELOW *";
    document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    document.getElementById("demoDisplayIMG").style.display = "revert";

    //   demoDisplayIMG demoDisplayImgTABLE demoDisplayMessageSPAN
    //   mainDisplaySVG
  } else {
    currentSelectedDNAtester = testerVal;
    let theTester = currentMatrix.details.testerList[testerVal];
    document.getElementById("SelectPedigreeNameH2").innerText = "Select Pedigree of " + theTester.testerName + " to Shared Ancestor" + (theTester.ancestorMatchesNum == 1 ? "" : "s");

    // document.getElementById("demoDisplayImgTABLE").style.display = "none";

    if (theTester.pedigreeReady == "never") {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This DNA Tester does not have a Pedigree entered in WikiTree to display.";
      return;
      // document.getElementById("mainDisplaySVG").innerHTML = "";
    } else if (theTester.ancestorMatchesNum == 0) {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayIMG").style.display = "none";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This DNA Tester does not match any Shared Ancestor.";
      // document.getElementById("mainDisplaySVG").innerHTML = "";
      return;
    } else {
      document.getElementById("mainDisplaySVG").setAttribute("width" , maxWidth);
      document.getElementById("mainDisplaySVG").setAttribute("height" ,  100);
      document.getElementById("mainDisplaySVG").innerHTML = '<polyline points="0,140 180,140 90,0 0,140" fill="red" stroke="red"></polyline>';
    }

  }

  console.log({testerVal});
  if (testerVal) {
    drawSelectedPedigree(testerVal);
  }
  // numGensInBBar FullPedigreeNameH2 FullPedigreeSELECT

} 

function reDrawSelectDescendants (dGenerations2Show) {
	// console.log("B4:", currentMatrix.details.ancestorList[2].testerMatchesNum)
  updateLinksToSharedAncestors();
	// console.log("Af:", currentMatrix.details.ancestorList[2].testerMatchesNum)
  // updateButtonBarIconsAndCounters("toggleMode8") ;
  // let numGensInBBarSPAN = document.getElementById("numGensInBBar");
  let maxWidth = 900; 

  let ancVal = document.getElementById("SelectDescendancySELECT").value;

  document.getElementById("demoDisplayMessageSPAN").innerText = "";
  document.getElementById("mainDisplaySVG").innerHTML = "";
  document.getElementById("mainDisplaySVG").setAttribute("width" , 2);
  document.getElementById("mainDisplaySVG").setAttribute("height" , 2);

  if (ancVal =="") {
    document.getElementById("SelectDescendancyNameH2").innerText = "* DEMO IMAGE BELOW *";
    document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    document.getElementById("demoDisplayIMG").style.display = "revert";

  
  
    //   demoDisplayIMG demoDisplayImgTABLE demoDisplayMessageSPAN
    //   mainDisplaySVG
  } else {
    currentSelectedAncestor = ancVal;

    let theAncestor = currentMatrix.details.ancestorList[ancVal];
    document.getElementById("SelectDescendancyNameH2").innerText = "Select Descendancy from " + theAncestor.ancestorName + " to DNA Tester" + (theAncestor.testerMatchesNum == 1 ? "" : "s");

    // document.getElementById("demoDisplayImgTABLE").style.display = "none";
      document.getElementById("demoDisplayIMG").style.display = "none";

    if (theAncestor.testerMatchesNum == 0) {
      document.getElementById("demoDisplayImgTABLE").style.display = "revert";
      document.getElementById("demoDisplayMessageSPAN").innerText = "This Shared Ancestor does not connect to any DNA Testers currently entered in this Genetic Genealogy DNA Matrix.";
      document.getElementById("mainDisplaySVG").innerHTML = "";
    // } else if (theTester.pedigreeReady == "notYet") {
    //   document.getElementById("demoDisplayImgTABLE").style.display = "revert";
    //   document.getElementById("demoDisplayIMG").style.display = "none";
    //   document.getElementById("demoDisplayMessageSPAN").innerHTML = "The app is still loading the pedigree for this DNA Tester <BR>... please try again in a minute or so.";
    //   document.getElementById("mainDisplaySVG").innerHTML = "";
    } else {
      document.getElementById("mainDisplaySVG").setAttribute("width" , maxWidth);
      document.getElementById("mainDisplaySVG").setAttribute("height" ,   100);
      document.getElementById("mainDisplaySVG").innerHTML = '<polyline points="0,140 180,140 90,0 0,140" fill="red" stroke="red"></polyline>';
    }

  }

  console.log({ancVal});
  if (ancVal) {
    drawSelectedDescendancy( ancVal );
  }
  // numGensInBBar FullPedigreeNameH2 FullPedigreeSELECT

} 
