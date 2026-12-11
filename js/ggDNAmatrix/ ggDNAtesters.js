// ggDNAtesters

// This file should contain all the functions needed to manage the DNA Tester aspect of the GG DNA Matrix projects

// WHEN a DNA Tester is added to / removed from the Matrix, there are 3 places that should be updated:
//		* currentMatrix.details.testerList  (Array)
//			--> updated by adding (push) or removing (splice) an extry to the Array

//		* currentMatrix.testerCrossReference  (Array)
//			--> updated by call to function: updateAncestorsCrossReference();

//		* currentMatrix.details.testerList[t]['ancestorMatches']  
//			--> updated by call to function: updateLinksToSharedAncestors();


function numOfTestersWithMatchesBetweenParentChild(i0,i1, testerOrder) {
  let numMatches = 0;
  for (var j = i1 + 1; j < testerOrder.length ; j++) {
    if (j == i0 || j == i1) {
      continue;
    }

    let tester0ID = currentMatrix.testerCrossReference[ testerOrder[i0] ].ID;
    let tester1ID = currentMatrix.testerCrossReference[ testerOrder[i1] ].ID;
    let tester2ID = currentMatrix.testerCrossReference[ testerOrder[j] ].ID;
    let tester2IDtheOG = tester2ID;

    if (1.0 * tester1ID > 1.0 * tester2ID) {
      let tmp = tester2ID;
      tester2ID = tester1ID;
      tester1ID = tmp;  
    }
    let matrixIndex = tester1ID + "x" + tester2ID;
    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];

    if (1.0 * tester0ID > 1.0 * tester2IDtheOG) {
      let tmp = tester2IDtheOG;
      tester2IDtheOG = tester0ID;
      tester0ID = tmp;  
    }
    matrixIndex = tester0ID + "x" + tester2IDtheOG;
    let thisChildsPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];

    let isBothMatch = false;
    if (thisPairsMatches.auDNAnum + thisPairsMatches.mtDNAnum + thisPairsMatches.yDNAnum > 0 ) {
      if (isEyeOpen(testerOrder[i1]) || isEyeOpen(testerOrder[j])){
        numMatches++;
        isBothMatch = true;
      }
    }
    if (thisChildsPairsMatches.auDNAnum + thisChildsPairsMatches.mtDNAnum + thisChildsPairsMatches.yDNAnum > 0) {
      // console.log({i},{j},{matrixIndex},{thisPairsMatches},{thisChildsPairsMatches});
      if (isEyeOpen(testerOrder[i0]) || isEyeOpen(testerOrder[j])){
        numMatches++;
      } else {
        isBothMatch = false;
      }
    } else {
      isBothMatch = false;
    }

    if (isBothMatch) {
      numMatches += 0.5;
    }


  }
  return numMatches;
}



function numOfMatchesBetweenParentChildTesterOrderArray(pairIndex ) {
  let numMatches = 0;
  if (testerOrderArray[pairIndex].length < 2) {
    return 0;
  }

  let tester0ID = currentMatrix.testerCrossReference[ testerOrderArray[pairIndex][0] ].ID;
  let tester1ID = currentMatrix.testerCrossReference[ testerOrderArray[pairIndex][1] ].ID;

  let tester0 =  testerOrderArray[pairIndex][0] ;
  let tester1 =  testerOrderArray[pairIndex][1] ;

  console.log({tester0ID},{tester1ID});

  for (var j = pairIndex + 2; j < testerOrderArray.length ; j++) {    
    let tester2 =  testerOrderArray[j][0] ;
    // console.log({j}, {tester0ID}, {tester1ID});
    let tester2ID = currentMatrix.testerCrossReference[ tester2 ].ID;
    

    let matrixIndex = tester1ID + "x" + tester2ID;

    if (1.0 * tester1ID > 1.0 * tester2ID) {
      matrixIndex = tester2ID + "x" + tester1ID;
    }
    let thisChildsPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex];


    let matrixIndex2 = tester0ID + "x" + tester2ID;
    if (1.0 * tester0ID > 1.0 * tester2ID) {
      matrixIndex2 = tester2ID + "x" + tester0ID;
    }

    let thisPairsMatches = currentDNAtestersTestsCrossMatrix[matrixIndex2];

    let isBothMatch = false;
    if (thisPairsMatches.auDNAnum + thisPairsMatches.mtDNAnum + thisPairsMatches.yDNAnum > 0 ) {
      if (isEyeOpen(tester0) && isEyeOpen(tester2)){
        numMatches++;
        isBothMatch = true;
      }
    }
    if (thisChildsPairsMatches.auDNAnum + thisChildsPairsMatches.mtDNAnum + thisChildsPairsMatches.yDNAnum > 0) {
      // console.log({i},{j},{matrixIndex},{thisPairsMatches},{thisChildsPairsMatches});
      if (isEyeOpen(tester1) && isEyeOpen(tester2)){
        numMatches++;
      } else {
        isBothMatch = false;
      }
    } else {
      isBothMatch = false;
    }

    if (isBothMatch) {
      numMatches += 1.5;
    }


  }
  console.log("NumMatches Between ", testerOrderArray[pairIndex] , {numMatches});
  return numMatches;
}



function retrieveTestersAncestorsFromWikiTree() {
  console.log("DOING retrieveTestersAncestorsFromWikiTree");

  // currentMatrix.ancestorCrossReference = {};
  // currentMatrix.testerCrossReference = {};

  updateTestersCrossReference();
  updateAncestorsCrossReference();

  // add new Tester Pedigrees to thePeopleList by calling either 
  // the standard loadInfoFromWikiTree call (using getPeople) for regular WikiTree members who are DNA Testers
  // - OR - the custom function for adding Non WikiTreers

  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
    let thisTester = currentMatrix.details.testerList[i];
    // currentMatrix.testerCrossReference[ thisTester.testerID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
    // if (thisTester.testerWTID  > "" && thisTester.testerWTID != "none") {
    //   currentMatrix.testerCrossReference[ thisTester.testerWTID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
    //   currentMatrix.testerCrossReference[ thisTester.testerWTNum ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
      
    // } else if (thisTester.testerWTID  > "" && thisTester.testerWTID == "none") {      
    //   currentMatrix.testerCrossReference[ thisTester.testerWTID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
    //   currentMatrix.testerCrossReference[ thisTester.testerWTNum ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
    //   currentMatrix.testerCrossReference[ "T" + thisTester.testerID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
    // }


    thisTester["pedigreeReady"] = "notYet";
    if (thisTester && thisTester.testerWTID && thisTester.testerWTID > "" ) {
      if (thisTester.testerWTID == "none") {
        thisTester["pedigreeReady"] = "never";
        addNonWikiTreeTesterToPeopleList(thisTester);
      } else {
        loadInfoFromWikiTree('getPeople',thisTester.testerWTID,  'ancestors');
      // once loaded, will automatically call updateTestersAncestors with results
      }

    }
  }

  

  // for (var i = 0; i < currentMatrix.details.ancestorList.length; i++) {
  //   let thisAncestor = currentMatrix.details.ancestorList[i];
  //   currentMatrix.ancestorCrossReference[ thisAncestor.ancestorID ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
  //   if (thisAncestor.ancestorWTID  > "" && thisAncestor.ancestorWTID != "none") {
  //     currentMatrix.ancestorCrossReference[ thisAncestor.ancestorWTID ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
  //     currentMatrix.ancestorCrossReference[ thisAncestor.ancestorWTNum ] = {i:i, ID:thisAncestor.ancestorID , WTID:thisAncestor.ancestorWTID , WTnum:thisAncestor.ancestorWTNum  };
  //   } 
  // }

  // console.log("T14:" , currentMatrix.testerCrossReference["T14"]);
}

// This function will update the currentMatrix.testerCrossReference object
// The currentMatrix.testerCrossReference object allows multiple ways to find a DNA Tester record, depending on which piece of info you have
// index (i), WikiTree ID or WikiTree Number
function updateTestersCrossReference(){
	  currentMatrix.testerCrossReference = {};
	  for (var i = 0; i < currentMatrix.details.testerList.length; i++) {
	    let thisTester = currentMatrix.details.testerList[i];
	    currentMatrix.testerCrossReference[ thisTester.testerID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
	    if (thisTester.testerWTID  > "" && thisTester.testerWTID != "none") {
	      currentMatrix.testerCrossReference[ thisTester.testerWTID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
	      currentMatrix.testerCrossReference[ thisTester.testerWTNum ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:thisTester.testerWTNum  };
	      
	    } else if (thisTester.testerWTID  > "" && thisTester.testerWTID == "none") {      
	      currentMatrix.testerCrossReference[ thisTester.testerWTID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
	      currentMatrix.testerCrossReference[ thisTester.testerWTNum ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
	      currentMatrix.testerCrossReference[ "T" + thisTester.testerID ] = {i:i, ID:thisTester.testerID , WTID:thisTester.testerWTID , WTnum:"T" + thisTester.testerID  };
	    }
	}
}

function addNonWikiTreeTesterToPeopleList(thisTester) {
  console.log("Ready to addNonWikiTreeTesterToPeopleList", thisTester);
  let theTesterRecord = {Father:0, Mother:0};

  theTesterRecord.Gender = thisTester.testerGender;
  theTesterRecord.IsLiving = thisTester.testerIsLiving;
  theTesterRecord.RealName = thisTester.testerName.replace(thisTester.testerLNAB,"");
  theTesterRecord.LastNameAtBirth = thisTester.testerLNAB;
  theTesterRecord.Id = "T" + thisTester.testerID;
  theTesterRecord.Name = thisTester.testerName;


  thePeopleList[theTesterRecord.Id] = theTesterRecord;
    // testerBio : "BirthDate:1950s|BirthDateDecade:|BirthLocation:Ontario, Canada|"


}

  // thePeopleList = {}; // key for each object in this list will be the WikiTree ID # for person (WTNum) - or - "O" + OtherID from "others" table in DB
  // testerAhnentafels = []; // array of Ahnentafel arrays for each Tester ... using same index as currentMatrix.details.testerList 
  // edgeAncestors = []; // list of ancestors that don't have an entry in thePeopleList (YET) ... if > 10 generations is required, then these are the peeps to retrieve next

function updateTestersAncestors( keys, theDataFromWikiTree) {
  console.log( "updateTestersAncestors", {keys}, {theDataFromWikiTree} );
  let theWTnum = theDataFromWikiTree[0].resultByKey[keys].Id;
  console.log(keys + " = ID # ", theWTnum);
  let thisTesterIndex = currentMatrix.testerCrossReference[keys].i ; // position in currentMatrix.details.testerList (i.e.,  the "i" in the for (i ) loop)
  let thisTester = currentMatrix.details.testerList[ thisTesterIndex ];

  let negativeNumTranslator = {};

  for ( num in theDataFromWikiTree[0].people) {
    // console.log(num, theDataFromWikiTree[0].people[num].RealName + " " + theDataFromWikiTree[0].people[num].LastNameAtBirth);
    let indexNum = num;
    if (num < 0) {
      console.log("Found ",num, "in ancestors of",keys);
      currentNegativeNumberCounter++;
      indexNum = "N" + currentNegativeNumberCounter;
      negativeNumTranslator[num] = indexNum;
      theDataFromWikiTree[0].people[num].RealName = "Private";
      theDataFromWikiTree[0].people[num].LastNameAtBirth = "Person";
      theDataFromWikiTree[0].people[num]["OrigID"] = num;
      theDataFromWikiTree[0].people[num].Id = indexNum;
    }

    thePeopleList[indexNum] = theDataFromWikiTree[0].people[num];
  }

  testerAhnentafels[thisTesterIndex] = [theWTnum, theWTnum];

  if (thePeopleList[theWTnum].Father < 0) {
    thePeopleList[theWTnum].Father = negativeNumTranslator[thePeopleList[theWTnum].Father];
  }
  if (thePeopleList[theWTnum].Mother < 0) {
    thePeopleList[theWTnum].Mother = negativeNumTranslator[thePeopleList[theWTnum].Mother];
  }

  if (thePeopleList[theWTnum].Father && thePeopleList[theWTnum].Father != 0) {
    addToTesterAhnentafelArray(thisTesterIndex, theWTnum , 2 , thePeopleList[theWTnum].Father , negativeNumTranslator );
  }
  if (thePeopleList[theWTnum].Mother && thePeopleList[theWTnum].Mother != 0) {
    addToTesterAhnentafelArray(thisTesterIndex, theWTnum , 3 , thePeopleList[theWTnum].Mother  , negativeNumTranslator);
  }

  thisTester["pedigreeReady"] = "yes";
};

function addToTesterAhnentafelArray(thisTesterIndex, theWTnum , ahnNum , personID , negativeNumTranslator) {
  // STEP 0: Convert negative ID #s to placeholder numbers "N" + counter, so they can exist in the tree
  if (personID < 0) {
    personID = negativeNumTranslator[personID];
  }

  if (thePeopleList[personID].Father < 0) {
    thePeopleList[personID].Father = negativeNumTranslator[thePeopleList[personID].Father];
  }
  if (thePeopleList[personID].Mother < 0) {
    thePeopleList[personID].Mother = negativeNumTranslator[thePeopleList[personID].Mother];
  }


  // STEP 1:  Set the Ahnentafel number for this Tester to the Person ID from thePeopleList
  testerAhnentafels[thisTesterIndex][ahnNum] = personID;

  // STEP 2:  Recursively call this function with the Father and Mother, if they exist
  //          If they don't exist in thePeopleList, then add them to the list of EdgeAncestors for further follow-up
  if (thePeopleList[personID] && thePeopleList[personID].Father && thePeopleList[personID].Father != 0) {
      if (thePeopleList[ thePeopleList[personID].Father ]) {
        addToTesterAhnentafelArray(thisTesterIndex, personID , 2*ahnNum , thePeopleList[personID].Father  , negativeNumTranslator);
      } else {
        if (edgeAncestors.indexOf(thePeopleList[personID].Father) == -1){
          edgeAncestors.push(thePeopleList[personID].Father);
        }
      }
  }
  if (thePeopleList[personID] && thePeopleList[personID].Mother && thePeopleList[personID].Mother != 0) {
      if (thePeopleList[ thePeopleList[personID].Mother ]) {
        addToTesterAhnentafelArray(thisTesterIndex, personID , 2*ahnNum + 1 , thePeopleList[personID].Mother , negativeNumTranslator );
      } else {
        if (edgeAncestors.indexOf(thePeopleList[personID].Mother) == -1){
          edgeAncestors.push(thePeopleList[personID].Mother);
        }
      }
  }

}


function addTester() {
  // matrixStatus.numTesters++;
  // updateButtonBarIconsAndCounters("toggleMode1") ;
}

// function editTester() {
//    let contentHTML = "<table border=0 align=center><TR><TH colspan=2 align=center><H2>Choose an existing DNA Tester to EDIT</H2></TH></TR>" + 
//         "<TR><TH colspan=2 align=center><SELECT><option value=''>Click here to choose DNA Tester to Edit ...... <option value=1>Greg Clarke  <option value=2>Mags Gaulden  <option value=3>Betsy Ko <option value=4>Chris Ferraiolo </SELECT></TH></TR>" + 
//         "<TR><TH colspan=2 align=center><button onclick='editDNAtesterNow();'>Edit DNA Tester</button></TH></TR>" + 
//         "</TABLE>";

//     document.getElementById("theBlobTable").innerHTML = contentHTML;
//     document.getElementById("ggDNAmatrixExplainerH1").innerText = "Edit DNA Tester";
// }

function subTester() {
  if (matrixStatus.numTesters > 0) {
    // matrixStatus.numTesters--;
    // updateButtonBarIconsAndCounters("toggleMode2") ;
  }
}

function removeDNAtester(testerNum = -1) {
  let testerName = ""; 
  if (testerNum > -1) {
    testerName = currentMatrix.details.testerList[testerNum].testerName;
  } else {
    if (document.getElementById("removeDNAtesterSELECT").value > "") {
      testerNum = document.getElementById("removeDNAtesterSELECT").value;
      testerName = currentMatrix.details.testerList[testerNum].testerName;
    }
  
    if (testerName == "") {
      showWarningMessage("You need to choose a <B>DNA Tester to REMOVE</B> from the drop-down list.");
      return;
    } else {
      showWarningMessage("");
    }
  }

   let contentHTML = "<H2>Are you SURE you want to Remove this DNA Tester ?</H2>" +       

        "<H4><B>ARE YOU SURE you want to remove "+ testerName.toUpperCase() +" ?</B></H4>"   +
        "<P>This will:<UL><LI>Remove "+ testerName + " from this Genetic Genealogy DNA Matrix</LI><LI>Also <B>remove all DNA Matches</B> associated with "+ testerName + " from the Matrix</LI></UL></P>"   +
        "<P align=center><button onclick='removeDNAtesterNow(" + testerNum + ");'>YES - Please Remove this DNA Tester - "+ testerName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;
}
    

function removeDNAtesterNow(testerNum) {
  showWarningMessage("");
   let testerName = ""; 
    
      testerName = currentMatrix.details.testerList[testerNum].testerName;
    


   let contentHTML = "<H2>Are you REALLY REALLY SURE you want to Remove this DNA Tester ?</H2>" +   
      "<H4><B>ARE YOU REALLY SURE you want to remove "+ testerName.toUpperCase() +" ?</B></H4>" +
        "<BR/><BR/><BR/><P align=center><button onclick='removeDNAtesterRightNow("+testerNum + ");'>YES - I'm DEFINITELY Sure - Please Remove this DNA Tester - "+ testerName + "</button> </P>" + 
        "<P align=center><button style='background-color:red;' onclick='returnHome();'>NO - I changed my mind! Cancel that request!</button> </P>"  ;

    document.getElementById("theBlobTable").innerHTML = contentHTML;    
}


async function removeDNAtesterRightNow(testerNum) {
  // matrixStatus.numTesters--;
  // returnHome() ;
  showWarningMessage("DNA Tester removed from this GG DNA Matrix.", 'darkgreen', 'white');
  let testerIDtoRemove = currentMatrix.details.testerList[testerNum].testerID;
  

  await retrieveFromSQL("removeTester", ["ID=" + testerIDtoRemove ]);
  getMatrixDetailsAndUpdate( currentMatrix.matrixID );
}


function toggleNewTesterRows(isWikiTree = true) {
  $(".WikiTreeMemberRow").map(function() { this.style.display = isWikiTree == false ? "none" : "revert" ; });
  $(".NOTonWTreeRow").map(function() { this.style.display = isWikiTree == true ? "none" : "revert" ; });
  showWarningMessage("");
}



function addTesterFromPersonPopupList( WTID ) {
  console.log("GOing to  addTesterFromPersonPopupList", {WTID});
  let thePerson = thePeopleList[WTID];
  console.log({thePerson});
  toggleMode("toggleMode1");
  toggleNewTesterRows(false);

  console.log({thePerson});
  document.getElementById("addTesterTopLabel2").innerHTML = "<BR>" + "<A id=PopupWikiTreeTesterName target=_blank href='https://www.wikitree.com/wiki/" + thePerson.Name + "'>" + thePerson.Name + "</A>";
  // document.getElementById("addTesterFullName").innerHTML = thePerson.RealName + " " + thePerson.LastNameAtBirth;
  document.getElementById("NotWTreeFullName").value = thePerson.RealName + " " + thePerson.LastNameAtBirth;
  document.getElementById("addTesterLNAB").innerHTML = thePerson.LastNameAtBirth;
  if (thePerson.Gender == "Male") {
    document.getElementById("OtherGenderFemaleLabel").style.display = "none";
    document.getElementById("OtherGenderMale").checked = true;;
  } else if (thePerson.Gender == "Female") {
    document.getElementById("OtherGenderMaleLabel").style.display = "none";
    document.getElementById("OtherGenderFemale").checked = true;;
  }

  if (thePerson.IsLiving == 1) {
    document.getElementById("IsOtherDeadLabel").style.display = "none";
    document.getElementById("IsOtherLiving").checked = true;;
  } else if (thePerson.IsLiving == 0) {
    document.getElementById("IsOtherLivingLabel").style.display = "none";
    document.getElementById("IsOtherDead").checked = true;;
  }

  if (thePerson.BirthDate) {  
    // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDate;
    document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDate;
  } else {
    // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDateDecade;
    document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDateDecade;
  }

  // document.getElementById("addTesterBirthLocation").innerHTML = thePerson.BirthLocation;
  document.getElementById("NotWTreeBirthLocation").value = thePerson.BirthLocation;

  $(".NOTonPopUpWTreer").map(function() { this.style.display =  "none" ; });
}



async function loadUpWikiTreeDNAtester(WTID) {
	console.log("loadUpWikiTreeDNAtester",{WTID});
  let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  console.log({responsePerson});
  let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let HaploY = "";
  let HaploMT = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
      

  let testerTests = "";

  if (responseTests && responseTests[0] && responseTests[0].dnaTests && responseTests[0].dnaTests.length > 0) {
    for (var i = 0; i < responseTests[0].dnaTests.length; i++) {
      if (testerTests > "") {testerTests += "|";}
      testerTests += responseTests[0].dnaTests[i].dna_id;

      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type].push(responseTests[0].dnaTests[i]);
      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].dna_name + "</LI>";

      if (responseTests[0].dnaTests[i].dna_type == "auDNA" && GEDmatchID == "" && responseTests[0].dnaTests[i].gedmatch > "") {
        GEDmatchID = responseTests[0].dnaTests[i].gedmatch;
      } else if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && mitoYDNA_mtDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_mtDNAkit = responseTests[0].dnaTests[i].mitoydna;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && mitoYDNA_yDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_yDNAkit = responseTests[0].dnaTests[i].mitoydna;
      }

      if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && HaploMT == "" && responseTests[0].dnaTests[i].haplom > "") {
        HaploMT = responseTests[0].dnaTests[i].haplom;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && HaploY == "" && responseTests[0].dnaTests[i].haplo > "") {
        HaploY = responseTests[0].dnaTests[i].haplo;
      }
    }
  }

  if (DNAtestsArrayObject.auDNATestsList == "") {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList = "<UL>" + DNAtestsArrayObject.auDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.mtDNATestsList == "") {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList = "<UL>" + DNAtestsArrayObject.mtDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.yDNATestsList == "") {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList = "<UL>" + DNAtestsArrayObject.yDNATestsList + "</UL>";
  }

  console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addDNAtesterTR").style.display = "none" ; 
  document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddAnotherViewAllTR").style.display = "revert" ; 
  document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  if (!personObj.BirthLocation) {
    personObj.BirthLocation = "";
  }

  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD><A target=_blank href=\"https://www.wikitree.com/wiki/" + personObj.Name + "\"  >" + personObj.RealName + " " + personObj.LastNameAtBirth + "</A>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + personObj.Name +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>DNA Tests</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org YDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
    }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
  }

  theInnerHTML += "</TABLE>";

  document.getElementById("AddTestsUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddDNATesterTableTopH2").innerHTML = "DNA Tester added!";

    // FIELDS TO ADD TO DB
    //   type
    //   bio
    //   LNAB
    //   gender
    //   living
    //   GEDmatch
    //   mtKit
    //   yKit
    //   haploY
    //   haploMT

  let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" + 
    "DeathDate:" + personObj.DeathDate + "|" + "DeathDateDecade:" + personObj.DeathDateDecade + "|" + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewTester", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID, "type=W", "WTNum=" + personObj.Id, "name=" + personObj.RealName + " " + personObj.LastNameAtBirth,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
    "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  await getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );

	//		* currentMatrix.testerCrossReference  (Array)
	updateTestersCrossReference();

	//		* currentMatrix.details.testerList[t]['ancestorMatches']  
	updateLinksToSharedAncestors();

	updateButtonBarIconsAndCounters("toggleMode0") ;
	setTimeOut(() => {updateButtonBarIconsAndCounters("toggleMode0") }, 2000)


}

async function loadUpWikiTreeDNAtesterFromPopup(WTID) {
  let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  console.log({responsePerson});
  let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let HaploY = "";
  let HaploMT = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
      

  let testerTests = "";

  if (responseTests && responseTests[0] && responseTests[0].dnaTests && responseTests[0].dnaTests.length > 0) {
    for (var i = 0; i < responseTests[0].dnaTests.length; i++) {
      if (testerTests > "") {testerTests += "|";}
      testerTests += responseTests[0].dnaTests[i].dna_id;

      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type].push(responseTests[0].dnaTests[i]);
      DNAtestsArrayObject[responseTests[0].dnaTests[i].dna_type + "TestsList"] += "<LI>" + responseTests[0].dnaTests[i].dna_name + "</LI>";

      if (responseTests[0].dnaTests[i].dna_type == "auDNA" && GEDmatchID == "" && responseTests[0].dnaTests[i].gedmatch > "") {
        GEDmatchID = responseTests[0].dnaTests[i].gedmatch;
      } else if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && mitoYDNA_mtDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_mtDNAkit = responseTests[0].dnaTests[i].mitoydna;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && mitoYDNA_yDNAkit == "" && responseTests[0].dnaTests[i].mitoydna > "") {
        mitoYDNA_yDNAkit = responseTests[0].dnaTests[i].mitoydna;
      }

      if (responseTests[0].dnaTests[i].dna_type == "mtDNA" && HaploMT == "" && responseTests[0].dnaTests[i].haplom > "") {
        HaploMT = responseTests[0].dnaTests[i].haplom;
      } else if (responseTests[0].dnaTests[i].dna_type == "yDNA" && HaploY == "" && responseTests[0].dnaTests[i].haplo > "") {
        HaploY = responseTests[0].dnaTests[i].haplo;
      }
    }
  }

  if (DNAtestsArrayObject.auDNATestsList == "") {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList = "<UL>" + DNAtestsArrayObject.auDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.mtDNATestsList == "") {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList = "<UL>" + DNAtestsArrayObject.mtDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.yDNATestsList == "") {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList = "<UL>" + DNAtestsArrayObject.yDNATestsList + "</UL>";
  }

  console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addDNAtesterTR").style.display = "none" ; 
  document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddAnotherViewAllTR").style.display = "revert" ; 
  document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  if (!personObj.BirthLocation) {
    personObj.BirthLocation = "";
  }

  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD><A target=_blank href=\"https://www.wikitree.com/wiki/" + personObj.Name + "\"  >" + personObj.RealName + " " + personObj.LastNameAtBirth + "</A>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + personObj.Name +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>DNA Tests</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org YDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
    }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
  }

  theInnerHTML += "</TABLE>";

  document.getElementById("AddTestsUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddDNATesterTableTopH2").innerHTML = "DNA Tester added!";

    // FIELDS TO ADD TO DB
    //   type
    //   bio
    //   LNAB
    //   gender
    //   living
    //   GEDmatch
    //   mtKit
    //   yKit
    //   haploY
    //   haploMT

  let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" + 
    "DeathDate:" + personObj.DeathDate + "|" + "DeathDateDecade:" + personObj.DeathDateDecade + "|" + "DeathLocation:" + personObj.DeathLocation ;

  await retrieveFromSQL("addNewTester", ["ID=" + currentMatrix.matrixID, "WTID=" + WTID, "type=W", "WTNum=" + personObj.Id, "name=" + personObj.RealName + " " + personObj.LastNameAtBirth,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
    "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );
}

async function loadNonWikiTreeDNAtester() {
  // let responsePerson = await loadInfoFromWikiTree("getPeople",WTID,"person");
  // console.log({responsePerson});
  // let personObj = responsePerson[0].people[ responsePerson[0].resultByKey[WTID].Id ];

  // let responseTests = await loadInfoFromWikiTree("getDNATestsByTestTaker",WTID,"DNAtests");
  // console.log({responseTests});

  let DNAtestsArrayObject = {"auDNA" : [], "mtDNA":[], "yDNA":[], "auDNATestsList":"", "mtDNATestsList":"", "yDNATestsList":""};

  let GEDmatchID = "";
  let mitoYDNA_mtDNAkit = "";
  let mitoYDNA_yDNAkit = "";
  let HaploMT = "";
  let HaploY = "";
  

  let testerTests = "" ;

    for (var i = 1; i < allDNAtestTypes.length; i++) {
      if (allDNAtestTypes[i] && allDNAtestTypes[i].type > ""){
        let theDNAtype = allDNAtestTypes[i].type.replace("DNA","");
        if (document.getElementById("OtherTYPE" + theDNAtype + i).checked == true) {
          if (testerTests == "") {testerTests += "|";}
          testerTests +=document.getElementById("OtherTYPE" + theDNAtype + i).value + "|";

          DNAtestsArrayObject[allDNAtestTypes[i].type].push(allDNAtestTypes[i]);
          DNAtestsArrayObject[allDNAtestTypes[i].type + "TestsList"] += "<LI>" + allDNAtestTypes[i].name + "</LI>"              
        }            
      }
    }
       


  if (DNAtestsArrayObject.auDNATestsList == "") {
    DNAtestsArrayObject.auDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.auDNATestsList = "<UL>" + DNAtestsArrayObject.auDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.mtDNATestsList == "") {
    DNAtestsArrayObject.mtDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.mtDNATestsList = "<UL>" + DNAtestsArrayObject.mtDNATestsList + "</UL>";
  }
  if (DNAtestsArrayObject.yDNATestsList == "") {
    DNAtestsArrayObject.yDNATestsList = "<I>none</I>";
  } else {
    DNAtestsArrayObject.yDNATestsList = "<UL>" + DNAtestsArrayObject.yDNATestsList + "</UL>";
  }

  // console.log({DNAtestsArrayObject});

  $(".WikiTreeMemberRow").map(function() { this.style.display =  "none" ;});
  $(".NOTonWTreeRow").map(function() { this.style.display = "none" ; });

  document.getElementById("TesterTypeRadioBtnTR").style.display = "none" ; 
  document.getElementById("addDNAtesterTR").style.display = "none" ; 
  document.getElementById("saveDNAtesterTR").style.display = "none" ; 
  document.getElementById("AddAnotherViewAllTR").style.display = "revert" ; 
  document.getElementById("AddTestsUpdateInfoTR").style.display = "revert" ; 

  let personObj = {};

  personObj.FullName = document.getElementById("NotWTreeFullName").value;
  personObj.LastNameAtBirth = document.getElementById("NotWTreeLastName").value;
  personObj.BirthDate = document.getElementById("NotWTreeBirthDate").value;
  personObj.BirthLocation = document.getElementById("NotWTreeBirthLocation").value;
  personObj.Gender = document.getElementById("OtherGenderMale").checked == true ? "Male" : "Female";
  personObj.IsLiving = document.getElementById("IsOtherLiving").checked;

  GEDmatchID = document.getElementById("NotWTreeGEDmatchID").value;
  mitoYDNA_mtDNAkit = document.getElementById("NotWTreemitoYDNA_mtDNAkit").value;
  mitoYDNA_yDNAkit = document.getElementById("NotWTreemitoYDNA_yDNAkit").value;
  HaploMT = document.getElementById("NotWTreemitoHaploMT").value;
  HaploY = document.getElementById("NotWTreemitoHaploY").value;
  
  let theInnerHTML = "<table border=0>";
  theInnerHTML += "<TR><TD align=right><B>DNA Tester:</B></TD><TD>" + personObj.FullName  +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>WikiTree ID:</B></TD><TD>" + "<I>n/a</I>" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>&nbsp;</B></TD><TD>" + "&nbsp;" +"</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Last Name at Birth:</B></TD><TD>" + personObj.LastNameAtBirth + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Born:</B></TD><TD>" + personObj.BirthDateDecade + "<BR/>" + personObj.BirthLocation + "</TD></TR>";
  let isLiving = personObj.IsLiving ? "true":"false" ; // false;
  // if (!personObj.DeathDate || personObj.DeathDate == "" || personObj.DeathDate.substring(0,4) == "0000") {
  //   isLiving = true;
  // }
  theInnerHTML += "<TR><TD align=right><B>Gender:</B></TD><TD>" + personObj.Gender + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right><B>Is Living:</B></TD><TD>" + isLiving + "</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "<BR><BR><HR/>" +"</TD></TR>";
  theInnerHTML += "<TR><TD colspan=2 align=center><B>DNA Tests</B><BR>&nbsp;</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>Autosomal DNA:</B></TD><TD>" + DNAtestsArrayObject.auDNATestsList + "</TD></TR>";
  theInnerHTML += "<TR><TD align=right valign=top><B>mitochondrial (mtDNA):</B></TD><TD>" + DNAtestsArrayObject.mtDNATestsList + "</TD></TR>";
  if (personObj.Gender == "Male"){
    theInnerHTML += "<TR><TD align=right valign=top><B>Y DNA:</B></TD><TD>" + DNAtestsArrayObject.yDNATestsList + "</TD></TR>";
  }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>GEDmatch ID:</B></TD><TD><A target=_blank href=https://app.gedmatch.com/OneToManyFreeLimited.php?kit_num=" + GEDmatchID +">" + GEDmatchID + "</A></TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org mtDNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/mtKit?MtyID=" + mitoYDNA_mtDNAkit + ">" + mitoYDNA_mtDNAkit + "</A></TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>mitoYDNA.org Y DNA Kit #:</B></TD><TD><A target=_blank href=https://www.mitoydna.org/public/YKit?MtyID=" + mitoYDNA_yDNAkit + ">" + mitoYDNA_yDNAkit + "</A></TD></TR>";
    }
  theInnerHTML += "<TR><TD colspan=2 align=center>" + "&nbsp;" +"</TD></TR>";
    theInnerHTML += "<TR><TD align=right><B>mtDNA Haplogroup:</B></TD><TD>" + HaploMT + "</TD></TR>";
    if (personObj.Gender == "Male"){
      theInnerHTML += "<TR><TD align=right><B>Y DNA Haplogroup:</B></TD><TD>" + HaploY + "</TD></TR>";
    }
  theInnerHTML += "</TABLE>";

  document.getElementById("AddTestsUpdateInfoTH").innerHTML = theInnerHTML;
  document.getElementById("AddDNATesterTableTopH2").innerHTML = "DNA Tester added!";
//   TesterTypeRadioBtnTR
// AddTestsUpdateInfoTR
// addDNAtesterTR
// saveDNAtesterTR

//   NotWTreemitoHaploMT

// NotWTreemitoHaploY

   let bioFields = ["BirthDate","BirthDateDecade","BirthLocation","DeathDate","DeathDateDecade","DeathLocation"];
  for (var i = 0; i < bioFields.length; i++) {
    bioFields[i]
    if (!personObj[bioFields[i]]) {personObj[bioFields[i]] = "";}
  }


  let theBio = "BirthDate:" + personObj.BirthDate + "|" + "BirthDateDecade:" + personObj.BirthDateDecade + "|"  + "BirthLocation:" + personObj.BirthLocation + "|" ;

  await retrieveFromSQL("addNewTester", ["ID=" + currentMatrix.matrixID, "WTID=none", "type=O", "WTNum=" + personObj.Id, "name=" + personObj.FullName,
    "LNAB=" + personObj.LastNameAtBirth, "gender=" + personObj.Gender, "living=" + personObj.IsLiving, "GEDmatch=" + GEDmatchID , "mtKit=" + mitoYDNA_mtDNAkit , "yKit=" + mitoYDNA_yDNAkit,
    "haploY=" + HaploY, "haploMT=" + HaploMT, "bio=" + theBio, "testerTests=" + testerTests]);

  getMatrixDetailsAndUpdate(  currentMatrix.matrixID, false );

}


function addDNAtesterNow() {
  let isWikiTreer = !($(".WikiTreeMemberRow")[0].style.display == "none");
  console.log("ADDING A WIKITREER: ", {isWikiTreer});
  if (!isWikiTreer && document.getElementById("addTesterLNAB").innerHTML.indexOf("<input") == -1) {
    console.log("READY TO LOAD a WIKITREER from a PERSON POPUP CLICK !!!!");
    let theWTID = document.getElementById("PopupWikiTreeTesterName").innerText;
    loadUpWikiTreeDNAtesterFromPopup(theWTID);
    showWarningMessage("");

  } else if (isWikiTreer && document.getElementById("IsWTreeID").value.trim() == "") {
    console.log("NEED A VALUE HERE !!!!");
    showWarningMessage("<B>You need to enter a valid WikiTree ID.</B><BR><I>e.g. Clarke-11007</I>");
  } else if (isWikiTreer) {
    let theWTID = document.getElementById("IsWTreeID").value.trim();
    console.log("Will have to load up the profile of " + theWTID);
    loadUpWikiTreeDNAtester(theWTID);
    showWarningMessage("");

  } else if (isWikiTreer == false && (document.getElementById("NotWTreeFullName").value.trim() == "" || document.getElementById("NotWTreeLastName").value.trim() == "" || document.getElementById("NotWTreeBirthDate").value.trim() == "" || document.getElementById("NotWTreeBirthLocation").value.trim() == "")) {
    showWarningMessage("<B>You need to enter information in all four fields below.</B><BR><I>(even if it is simply 'Unknown' or 'Private')</I>");
  } else if (isWikiTreer == false && (document.getElementById("OtherGenderMale").checked  == false && document.getElementById("OtherGenderFemale").checked == false)) {
    showWarningMessage("<B>You need to choose a Gender.</B><BR><I>(Click the appropriate radio button below)</I>");
  } else if (isWikiTreer == false) {
    console.log("Will have to load up the profile of " + document.getElementById("NotWTreeFullName").value.trim());
    loadNonWikiTreeDNAtester();

    showWarningMessage("");
  }

}


async function updateTester( testerNum ) {
  console.log("Ready to UPDATE TESTER ", testerNum);
  // $name = $_GET['name'];
  // $LNAB = $_GET['LNAB'];
  // $bio = $_GET['bio'];
  // $living = $_GET['living'];
  
  // $GEDmatch = $_GET['GEDmatch'];
  // $mtKit = $_GET['mtKit'];
  // $yKit = $_GET['yKit'];
  // $haploY = $_GET['haploY'];
  // $haploMT = $_GET['haploMT'];
  // $testerTests = $_GET['testerTests'];
  // $mID - matrix ID 
  // $tID = testerID 

  let fullName = document.getElementById("NotWTreeFullName").value;
  let LNAB = document.getElementById("NotWTreeLastName").value;
  let GEDmatchID = document.getElementById("NotWTreeGEDmatchID").value;

  let theBio = "BirthDate:" + document.getElementById("NotWTreeBirthDate").value + "|" + "BirthLocation:" + document.getElementById("NotWTreeBirthLocation").value;

  let testerTests = "" ;
  let tID = currentMatrix.testerCrossReference[ testerNum ].ID;
  let theI = currentMatrix.testerCrossReference[ testerNum ].i;

  currentMatrix.details.testerList[ theI ].testerName = fullName;
  currentMatrix.details.testerList[ theI ].testerLNAB = LNAB;
  currentMatrix.details.testerList[ theI ].testerBio = theBio;
  currentMatrix.details.testerList[ theI ].testerGEDmatch = GEDmatchID;
  // currentMatrix.details.testerList[ theI ].testerLiving = (document.getElementById("IsOtherLiving").checked == true);

    for (var i = 1; i < allDNAtestTypes.length; i++) {
      if (allDNAtestTypes[i] && allDNAtestTypes[i].type > ""){

        let theDNAtype = allDNAtestTypes[i].type.replace("DNA","");
        if (document.getElementById("OtherTYPE" + theDNAtype + i).checked == true) {
          if (testerTests == "") {
            testerTests += "|";
          }
          
          testerTests +=document.getElementById("OtherTYPE" + theDNAtype + i).value + "|";
        }            
       
      }
    }
       
  await retrieveFromSQL("updateTester", ["mID=" + currentMatrix.matrixID, "tID=" + tID, "name=" + fullName ,
    "LNAB=" + LNAB,  "living=" + (document.getElementById("IsOtherLiving").checked == true), "GEDmatch=" + GEDmatchID , "mtKit=" + document.getElementById("NotWTreemitoYDNA_mtDNAkit").value , "yKit=" + document.getElementById("NotWTreemitoYDNA_yDNAkit").value,
    "haploY=" + document.getElementById("NotWTreemitoHaploY").value, "haploMT=" + document.getElementById("NotWTreemitoHaploMT").value, "bio=" + theBio, "testerTests=" + testerTests]);


  showListTesters();
}

function editTester( testerNum ) {

    console.log("GOing to  EDIT TESTER", {testerNum});
    let doneToggle = toggleMode("toggleMode1");
    toggleNewTesterRows(false);

    document.getElementById("ggDNAmatrixExplainerH1").innerHTML = "Update DNA Tester";
    document.getElementById("AddDNATesterTableTopH2").innerText = "Update Information for DNA Tester";
    document.getElementById("addDNAtesterButton").innerText = "Update DNA Tester";
    document.getElementById("addDNAtesterButton").setAttribute("onclick",  "updateTester(" + testerNum + ");");
    document.getElementById("AddTestsUpdateInfoTR").style.display = "revert";

    let theTester = currentMatrix.details.testerList[currentMatrix.testerCrossReference[testerNum].i];
    let theTesterTests = theTester.testerTests.split("|");
    let testerIndex = currentMatrix.testerCrossReference[testerNum].i;

    if (theTester.testerWTID == "none") {
      // NOT on WikiTree

        document.getElementById("NotWTreeFullName").value = theTester.testerName;
        document.getElementById("NotWTreeLastName").value =   theTester.testerLNAB;

        let theBio = theTester.testerBio.split("|");
        let theBioObject = {};
        for (var i = 0; i < theBio.length; i++) {
          let thisInfo = theBio[i].split(":");
          theBioObject[thisInfo[0]] = thisInfo[1];
        }

        if (theBioObject["BirthDate"]) {
            document.getElementById("NotWTreeBirthDate").value =   theBioObject["BirthDate"];
        } else if (theBioObject["BirthDateDecade"]) {
            document.getElementById("NotWTreeBirthDate").value =   theBioObject["BirthDateDecade"];
        }
        if (theBioObject["BirthLocation"]) {document.getElementById("NotWTreeBirthLocation").value =   theBioObject["BirthLocation"];}

        if (theTester.testerGender[0] == "M") {
          document.getElementById("OtherGenderFemaleLabel").style.display = "none";
          document.getElementById("OtherGenderMale").checked = true;;
        } else if (theTester.testerGender[0] == "F") {
          document.getElementById("OtherGenderMaleLabel").style.display = "none";
          document.getElementById("OtherGenderFemale").checked = true;;
        }
        
        if (theTester.testerIsLiving == 1) {
          document.getElementById("IsOtherDeadLabel").style.display = "none";
          document.getElementById("IsOtherLiving").checked = true;;
        } else if (theTester.testerIsLiving == 0) {
          document.getElementById("IsOtherLivingLabel").style.display = "none";
          document.getElementById("IsOtherDead").checked = true;;
        }

        document.getElementById("AddTestsUpdateInfoTR").innerHTML = "<TD colspan=2>"+
          "<HR><DIV align=center><B>ADD / UPDATE LINKS to ANCESTORS on WIKITREE to CONNECT to Other testers and Shared Ancestors</B><BR><BR>" + 
          "Click on buttons below to attach the closest Ancestor on WikiTree in each branch, where possible.<BR/>" +
            `<TABLE align=center border=1>
            <TR>          
              <TD align=center id=GGFFMMcell16> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 16 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell17> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 17 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell18> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 18 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell19> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 19 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell20> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 20 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell21> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 21 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell22> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 22 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell23> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 23 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell24> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 24 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell25> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 25 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell26> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 26 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell27> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 27 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell28> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 28 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell29> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 29 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
              <TD align=center id=GGFFMMcell30> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 30 + `);" class='tiny bkgdDarkBlue'>GG GF</button></TD>
              <TD align=center id=GGFFMMcell31> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 31 + `);" class='tiny bkgdDarkRed'>GG GM</button></TD>
            </TR>
            <TR>
          
              <TD colspan=2 align=center id=GGFFMMcell8> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 8 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell9> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 9 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell10> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 10 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell11> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 11 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell12> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 12 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell13> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 13 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell14> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 14 + `);" class='small smallMarginPadding bkgdDarkBlue'>G GF</button></TD>
              <TD colspan=2 align=center id=GGFFMMcell15> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 15 + `);" class='small smallMarginPadding bkgdDarkRed'>G GM</button></TD>
            </TR>
            <TR>
          
              <TD colspan=4 align=center id=GGFFMMcell4> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 4 + `);" class='small smallMarginPadding bkgdDarkBlue'>Grandfather</button></TD>
              <TD colspan=4 align=center id=GGFFMMcell5> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 5 + `);" class='small smallMarginPadding bkgdDarkRed'>Grandmother</button></TD>
              <TD colspan=4 align=center id=GGFFMMcell6> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 6 + `);" class='small smallMarginPadding bkgdDarkBlue'>Grandfather</button></TD>
              <TD colspan=4 align=center id=GGFFMMcell7> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 7 + `);" class='small smallMarginPadding bkgdDarkRed'>Grandmother</button></TD>
            </TR>
            <TR>
          
              <TD colspan=8 align=center id=GGFFMMcell2> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 2 + `);" class='small smallMarginPadding bkgdDarkBlue'>Father</button></TD>
              <TD colspan=8 align=center id=GGFFMMcell3> <button onclick="findNonWTancestorWithAhnNum(` + testerNum + `,` + 3 + `);" class='small smallMarginPadding bkgdDarkRed'>Mother</button></TD>
          </TR>

          <TR>
          <TD colspan=16 align=center>Non-WikiTree DNA Tester<BR><BR><B>` + theTester.testerName + `</B></TD>
          </TR>
          </TABLE><BR><DIV id=enterWikITreeIDforAncestorDIV></DIV>`;
          // "<BR><IMG width=95% src='../pix/ggDNAmatrix/FanChartBlank5gensWithAhnNums.png' /></TD>";

          if (testerAhnentafels[testerIndex] && testerAhnentafels[testerIndex].length > 2) {
            for (var i = 2; i < 32; i++) {
              if (testerAhnentafels[testerIndex][i] > ""){
                let ancPeep = thePeopleList[ testerAhnentafels[testerIndex][i] ];
                let ancName = ancPeep.RealName + " " + ancPeep.LastNameAtBirth;
                document.getElementById("GGFFMMcell" + i).innerHTML = ancName;
              }
            }
          }


    } else {
      let thePerson = thePeopleList[testerNum];

      console.log({thePerson});
      console.log({theTesterTests});

      console.log({thePerson});
      document.getElementById("addTesterTopLabel2").innerHTML = "<BR>" + "<A id=PopupWikiTreeTesterName target=_blank href='https://www.wikitree.com/wiki/" + thePerson.Name + "'>" + thePerson.Name + "</A>";
      // document.getElementById("addTesterFullName").innerHTML = thePerson.RealName + " " + thePerson.LastNameAtBirth;
      document.getElementById("NotWTreeFullName").value = thePerson.RealName + " " + thePerson.LastNameAtBirth;
      document.getElementById("NotWTreeLastName").value =   thePerson.LastNameAtBirth;
      if (thePerson.BirthDate) {
          document.getElementById("NotWTreeBirthDate").value =   thePerson.BirthDate;
      } else if (thePerson.BirthDateDecade) {
          document.getElementById("NotWTreeBirthDate").value =   thePerson.BirthDateDecade;
      }
      if (thePerson.BirthLocation) {document.getElementById("NotWTreeBirthLocation").value =   thePerson.BirthLocation;}

      if (thePerson.Gender == "Male") {
        document.getElementById("OtherGenderFemaleLabel").style.display = "none";
        document.getElementById("OtherGenderMale").checked = true;;
      } else if (thePerson.Gender == "Female") {
        document.getElementById("OtherGenderMaleLabel").style.display = "none";
        document.getElementById("OtherGenderFemale").checked = true;;
      }
      
      if (thePerson.IsLiving == 1) {
        document.getElementById("IsOtherDeadLabel").style.display = "none";
        document.getElementById("IsOtherLiving").checked = true;;
      } else if (thePerson.IsLiving == 0) {
        document.getElementById("IsOtherLivingLabel").style.display = "none";
        document.getElementById("IsOtherDead").checked = true;;
      }

    }

    let dnaTypes = ["au","mt","y"];
    for (var i = 0; i < theTesterTests.length; i++) {
      for (var t = 0; t < dnaTypes.length; t++) {
        let checkBox =document.getElementById("OtherTYPE" + dnaTypes[t] + theTesterTests[i]);
        if (checkBox) {
          checkBox.checked = true;
        }
      }
    }
      
    document.getElementById("NotWTreeGEDmatchID").value = theTester.testerGEDmatch;
    document.getElementById("NotWTreemitoYDNA_mtDNAkit").value = theTester.testerMitoYmtKit;
    document.getElementById("NotWTreemitoYDNA_yDNAkit").value = theTester.testerMitoYyKit;
    document.getElementById("NotWTreemitoHaploMT").value = theTester.testerHaploMT;
    document.getElementById("NotWTreemitoHaploY").value = theTester.testerHaploY;
    
    if (theTester.testerGender[0] == "F") {
        document.getElementById("NotWTreemitoYDNA_yDNAkitTR").style.display = "none";
        document.getElementById("NotWTreemitoYDNA_HaploY_TR").style.display = "none";
    }
        

    return;


    let thePerson = thePeopleList[WTID];
    console.log({thePerson});

    console.log({thePerson});
    document.getElementById("addTesterTopLabel2").innerHTML = "<BR>" + "<A id=PopupWikiTreeTesterName target=_blank href='https://www.wikitree.com/wiki/" + thePerson.Name + "'>" + thePerson.Name + "</A>";
    // document.getElementById("addTesterFullName").innerHTML = thePerson.RealName + " " + thePerson.LastNameAtBirth;
    document.getElementById("NotWTreeFullName").value = thePerson.RealName + " " + thePerson.LastNameAtBirth;
    document.getElementById("addTesterLNAB").innerHTML = thePerson.LastNameAtBirth;
    if (thePerson.Gender == "Male") {
      document.getElementById("OtherGenderFemaleLabel").style.display = "none";
      document.getElementById("OtherGenderMale").checked = true;;
    } else if (thePerson.Gender == "Female") {
      document.getElementById("OtherGenderMaleLabel").style.display = "none";
      document.getElementById("OtherGenderFemale").checked = true;;
    }

    if (thePerson.IsLiving == 1) {
      document.getElementById("IsOtherDeadLabel").style.display = "none";
      document.getElementById("IsOtherLiving").checked = true;;
    } else if (thePerson.IsLiving == 0) {
      document.getElementById("IsOtherLivingLabel").style.display = "none";
      document.getElementById("IsOtherDead").checked = true;;
    }

    if (thePerson.BirthDate) {  
      // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDate;
      document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDate;
    } else {
      // document.getElementById("addTesterBirthDate").innerHTML = thePerson.BirthDateDecade;
      document.getElementById("NotWTreeBirthDate").value = thePerson.BirthDateDecade;
    }

    // document.getElementById("addTesterBirthLocation").innerHTML = thePerson.BirthLocation;
    document.getElementById("NotWTreeBirthLocation").value = thePerson.BirthLocation;

    $(".NOTonPopUpWTreer").map(function() { this.style.display =  "none" ; });
}


async function connectAncestorToNonWikiTreer(testerNum,ahnNum) {
  let testerIndex = currentMatrix.testerCrossReference[testerNum].i;

  document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid lime 5px; border-radius:30px;";
  // document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = DIVhtml;
  // light up the cell in question
  for (var i = 2; i < 32; i++) {
    document.getElementById("GGFFMMcell" + i).style.backgroundColor = "white";
  }

  let theWTID = document.getElementById("newAncestorWikiTreeID4NonWikiTreer").value;
  console.log({theWTID});

  let theAncestors = await loadInfoFromWikiTree( 'getPeople', theWTID,  'ancestors4NonWT');
  console.log({theAncestors});
  let theAncestorWTNum = theAncestors[0].resultByKey[theWTID].Id;
  console.log({theAncestorWTNum});

  if (theAncestorWTNum == null) {
    // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!

    document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid black 5px; border-radius:5px; background-color:red; color:white;";
    document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = "ERROR: Could not find WikiTree profile :  " + theWTID + "<BR><BR>Please try again.";

    return;
  }

  for ( peep in theAncestors[0].people) {
    if (!thePeopleList[peep]) {
      thePeopleList[peep] = theAncestors[0].people[peep];
    }
  }

  console.log(thePeopleList[theAncestorWTNum])

  if (!testerAhnentafels[testerIndex]) {
    testerAhnentafels[testerIndex] = ["T" + testerNum, "T" + testerNum];
  }
  addToTesterAhnentafelArray(testerIndex,theAncestorWTNum,ahnNum,theAncestorWTNum,[]);

  console.log({testerIndex});
  console.log("currentMatrix.details.testerList[testerIndex]",currentMatrix.details.testerList[testerIndex]);

  currentMatrix.details.testerList[testerIndex]["pedigreeReady"] = "ready";

  document.getElementById("GGFFMMcell" + ahnNum).innerHTML = "<A target=_blank href=https://www.wikitree.com/wiki/" + thePeopleList[theAncestorWTNum]["Name"] + ">" + thePeopleList[theAncestorWTNum]["RealName"] + " " + theWTID + "</A>";

  let thisAhnNum = Math.floor(ahnNum/2);
  let prevAhnNum = ahnNum;
  let prevWTNum = theAncestorWTNum;

  
  while (thisAhnNum > 1) {
      if (document.getElementById("GGFFMMcell" + thisAhnNum)) {
        document.getElementById("GGFFMMcell" + thisAhnNum).innerHTML = "Private";
      }

      currentNegativeNumberCounter++;
      let indexNum = "N" + currentNegativeNumberCounter;
      let privateAnc = {"Id":indexNum};
      privateAnc["RealName"] = "Private";
      privateAnc["LastNameAtBirth"] = "Person";
      privateAnc["Mother"] = 0;
      privateAnc["Father"] = 0;

      if (prevAhnNum % 2 == 0) {
          privateAnc["Father"] = prevWTNum;
      } else {
          privateAnc["Mother"] = prevWTNum;
      }

      console.log({privateAnc},{thisAhnNum});

      thePeopleList[indexNum] = privateAnc;

      testerAhnentafels[testerIndex][thisAhnNum] = indexNum;

      prevAhnNum = thisAhnNum;
      prevWTNum = indexNum;          

      thisAhnNum = Math.floor(thisAhnNum/2);
  }

  let thisTester = thePeopleList["T" + testerNum];
  if (prevAhnNum % 2 == 0) {
      thisTester["Father"] = prevWTNum;
  } else {
      thisTester["Mother"] = prevWTNum;
  }

    document.getElementById('enterWikITreeIDforAncestorDIV').style = "border: solid black 5px; border-radius:5px; background-color:darkgreen; color:white;";
    document.getElementById('enterWikITreeIDforAncestorDIV').innerHTML = "Successfully added " + theWTID ;

  await retrieveFromSQL("addTesterMatch", ["mID=" + currentMatrix.matrixID, "tID=" + testerNum,  "WTNum=" + theAncestorWTNum, "WTID=" + theWTID ,"ahnNum=" + ahnNum, "notes=added" ]);

  for (var i = ahnNum + 1; i < 32; i++) {
    if (testerAhnentafels[testerIndex][i] && testerAhnentafels[testerIndex][i] > 0){
        document.getElementById("GGFFMMcell" + i).innerHTML =  thePeopleList[ testerAhnentafels[testerIndex][i] ]["Name"] ;
      }
  }
}

async function connectTesterMatchOnLoadingMatrix(testerNum,ahnNum, theWTID ) {
  // BASED ON LOGIC from function connectAncestorToNonWikiTreer(testerNum,ahnNum)
  console.log("connectTesterMatchOnLoadingMatrix(",testerNum,ahnNum, theWTID,")");

  let testerIndex = currentMatrix.testerCrossReference[testerNum].i;
  console.log({theWTID});

  let theAncestors = await loadInfoFromWikiTree( 'getPeople', theWTID,  'ancestors4NonWT');
  console.log({theAncestors});
  let theAncestorWTNum = theAncestors[0].resultByKey[theWTID].Id;
  console.log({theAncestorWTNum});

  if (theAncestorWTNum == null) {
    // WARNING DANGER WILL ROBINSON - null result - means bad WikiTree ID !!!
    console.log("WARNING : connectTesterMatchOnLoadingMatrix(testerNum,ahnNum, theWTID )   - DID NOT WORK !!!",theAncestors[0].resultByKey[theWTID]);
    return;
  }

  for ( peep in theAncestors[0].people) {
    if (!thePeopleList[peep]) {
      thePeopleList[peep] = theAncestors[0].people[peep];
    }
  }

  console.log(thePeopleList[theAncestorWTNum])

  if (!testerAhnentafels[testerIndex]) {
    testerAhnentafels[testerIndex] = ["T" + testerNum, "T" + testerNum];
  }

  addToTesterAhnentafelArray(testerIndex,theAncestorWTNum,ahnNum,theAncestorWTNum,[]);

  console.log({testerIndex});
  console.log("currentMatrix.details.testerList[testerIndex]",currentMatrix.details.testerList[testerIndex]);

  currentMatrix.details.testerList[testerIndex]["pedigreeReady"] = "ready";

  
  let thisAhnNum = Math.floor(ahnNum/2);
  let prevAhnNum = ahnNum;
  let prevWTNum = theAncestorWTNum;

  
  while (thisAhnNum > 1) {
      if (document.getElementById("GGFFMMcell" + thisAhnNum)) {
        document.getElementById("GGFFMMcell" + thisAhnNum).innerHTML = "Private";
      }

      currentNegativeNumberCounter++;
      let indexNum = "N" + currentNegativeNumberCounter;
      let privateAnc = {"Id":indexNum};
      privateAnc["RealName"] = "Private";
      privateAnc["LastNameAtBirth"] = "Person";
      privateAnc["Mother"] = 0;
      privateAnc["Father"] = 0;

      if (prevAhnNum % 2 == 0) {
          privateAnc["Father"] = prevWTNum;
      } else {
          privateAnc["Mother"] = prevWTNum;
      }

      console.log({privateAnc},{thisAhnNum});

      thePeopleList[indexNum] = privateAnc;

      testerAhnentafels[testerIndex][thisAhnNum] = indexNum;

      prevAhnNum = thisAhnNum;
      prevWTNum = indexNum;          

      thisAhnNum = Math.floor(thisAhnNum/2);
  }

  let thisTester = thePeopleList["T" + testerNum];
  if (prevAhnNum % 2 == 0) {
      thisTester["Father"] = prevWTNum;
  } else {
      thisTester["Mother"] = prevWTNum;
  }
}
