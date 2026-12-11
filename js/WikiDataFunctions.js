// variable to use for the ticker tape setInterval
tickerTapeIntervalID = -1;
howToTipsIntervalID = -1;
howToTipNum = -1;
listOfWikiIDsToRemember = '';
XdirectNumGenLeft = 3;


function loadCentralPersonInfo( parametersArray) {
	// parameters Array:
	// [ WikiTree_UserNameN , FamilyMembers2BecomeNextGenOfCentralPersons , RelativesOfCentralPersonsNeeded, 
	//		CentralPersonFieldNames, RelativesFieldNames, 
	//		currentGeneration, numGenerations , currentDepth, howDeep ]

	
	
	 WikiTree_UserName = parametersArray[0] ;
	// console.log("WikiTree_UserName" ,WikiTree_UserName);
	 FamilyMembers2BecomeNextGenOfCentralPersons  = parametersArray[1] ;
	 RelativesOfCentralPersonsNeeded = parametersArray[2] ;
			
	 CentralPersonFieldNames = parametersArray[3] ;
	 RelativesFieldNames = parametersArray[4] ;
			
	 currentGeneration = parametersArray[5] ;
	 numGenerations  = parametersArray[6] ;
	 currentDepth = parametersArray[7] ;
	 howDeep = parametersArray[8];
	
	// alert("Central Processing : " + WikiTree_UserName + " for " + numGenerations + " generations, extending to a depth of " + howDeep + ".");

	verifyCentralPersonID(WikiTree_UserName);
}

function tryAgainNewPersonID(theStatusMsg, badUserName) {
	// SETUP a feedback message based on what failed, then retry at getting those initial parameters
	var failureMsg = '<B>' + statusMsg + "</B><BR/>" + '<I>Failed WikiTree ID: ' + badUserName + "</I><BR/>";
	var statusMsg = theStatusMsg + "";

	if ( statusMsg.indexOf("Illegal") > -1 ) {
		failureMsg += "Not a properly formatted WikiTree ID (use format: Smith-12345)";
	} else if ( statusMsg.indexOf("Invalid") > -1 ) {
		failureMsg += "Not a valid WikiTree ID <BR>(probably a typo, either last name misspelled, or number after the dash is wrong)";
	} else if ( statusMsg.indexOf("denied") > -1 ) {
		failureMsg += "Private WikiTree Profile<BR>(You do not have permissions to view this profile. <BR>Login to WikiTree if you haven't already.<BR>Request access via their Profile Manager.)";
	} else if ( statusMsg.indexOf("undefined") > -1 ) {
		failureMsg += "Private WikiTree Profile<BR>(You do not have permissions to view this profile - OR - This profile does not exist.)";
	} else {
		failureMsg += "Unknown WikiTree profile  - access error";
	}

	failureMsg += "<BR/><BR/>Please try again.<P>";

	getInitialParameters( failureMsg );	// send out the request once more to get the initial parameters
}


function verifyCentralPersonID(WikiTree_UserName) {
	// console.log("WikiTree_UserName" ,WikiTree_UserName);
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	// alert("Going to check WikiTree for valid login with : " + WikiTree_UserName);
								 
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		data: { 'action': 'getPerson', 'appId': appID , 'key': WikiTree_UserName, 'fields': "Id,Name,FirstName,MiddleName,IsLiving,Gender,LastNameAtBirth,LastNameCurrent,BirthDate,Father,Mother,BioFather,BioMother,DataStatus", 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].person) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].person.Name ) {
						// alert ("UNDEFINED  -> PRIVATE PROFILE");
						tryAgainNewPersonID("undefined / private UserName", WikiTree_UserName);
					} else {
						// console.log("ma:",data[0].person.Mother);
						if (data[0].person.Mother == null) {
							console.log("ma: is NULL !  Need to load her parents before going forth and loading central person ...");
						}
						if (data[0].person.Father == null) {
							console.log("pa: PA is also NULL !  Need to load his parents before going forth and loading central person ...");
						}

						if (RelativesOfCentralPersonsNeeded.indexOf("getPeople") == 0) {
							goForthAndLoadPeople(WikiTree_UserName);
						} else {
							goForthAndLoadCentralPerson(WikiTree_UserName);
						}

					}
					  
				} else {
					// alert ("There is NO person data at all  - " + data[0].status);
					tryAgainNewPersonID(data[0].status, WikiTree_UserName);
				}
					
			} else {
				alert ("There is no data");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something has gone wrong! - ' + status);
		}
	});  // end var request";
	// alert("Done request ?");

}

function updateLoadingProgress(type=-1, otherInfo = '') {
	console.log("UPDATE of type " + type);
	if (type==0){
		//ALL about thePERSON
		for (var key in thePerson) {
		  console.log(key); // logs keys in thePerson
		  console.log(thePerson[key]); // logs values in myObject
		}
	} else if (type==1){
		// QUICK FACT CHECK re:  CENTRAL PERSON 
		console.log(thePersonWikiID + " : " + thePerson.FirstName + " "  + thePerson.LastNameAtBirth + " b. " + thePerson.BirthDate);
	} else if (type==2){
		// LIST OF ALL PEOPLE in COLLECTION
		console.log("PeopleCollection");
		for (var key in PeopleCollection) {
			let thisPerson = PeopleCollection[key];
			let extraInfoBits = '';
			if (thisPerson.Parents) {extraInfoBits += "[Ps] ";}
			if (thisPerson.Spouses) {extraInfoBits += "[Sp] ";}
			if (thisPerson.Siblings) {extraInfoBits += "[Sib] ";}
			if (thisPerson.Children) {extraInfoBits += "[Ch] ";}
			console.log(thisPerson.Name  + "(" +thisPerson.Id + ") : " + thisPerson.FirstName + " "  + thisPerson.LastNameAtBirth + " b. " + thisPerson.BirthDate  + " : " + extraInfoBits);
			if (thisPerson.SiblingType && otherInfo == 'v') {
				console.log(" .. is a " + thisPerson.SiblingType + " sibling");
			}
		}
	} else if (type==3){
		// LIST OF ALL PEOPLE in ARRAY
		console.log("AllPeopleArray");
		for (var i = 0; i <  AllPeopleArray.length; i++) {
			let thisPerson = PeopleCollection[ AllPeopleArray[i] ];
			console.log(thisPerson.Name + " : " + thisPerson.FirstName + " "  + thisPerson.LastNameAtBirth + " b. " + thisPerson.BirthDate);
		}
	} else if (type==4){
		// LIST OF ALL PEOPLE in AHNEN ARRAY
		console.log("AhnenArray");
		for (var i = 1; i <  AhnenArray.length; i++) {
			let thisPerson = PeopleCollection[ AhnenArray[i] ];
			if (thisPerson){
				console.log(i + " :  "  + thisPerson.Name + " : " + thisPerson.FirstName + " "  + thisPerson.LastNameAtBirth + " b. " + thisPerson.BirthDate);
			} else {
				console.log(i + " :   - "  );
			}
		}
	} else if (type==5){
		console.log("Next Batch of IDs " + otherInfo);
		
	} else if (type==6){
	}
}

function calcSiblingType(a_Person, a_Sibling) {
	if (a_Person.Father && a_Sibling.Father && a_Person.Father == a_Sibling.Father && a_Person.Mother && a_Sibling.Mother && a_Person.Mother == a_Sibling.Mother) {
		return 'Full';
	} else if (a_Person.Mother && a_Sibling.Mother && a_Person.Mother == a_Sibling.Mother) {
		return 'Maternal';

	} else if (a_Person.Father && a_Sibling.Father && a_Person.Father == a_Sibling.Father) {
		return 'Paternal';
	} else {
		return 'Unknown';
	}

}

function updatePersonInCollection ( personInfo) {
	var thePersonID = personInfo.Id;
	for (var key in personInfo) {
		PeopleCollection[thePersonID][key] = personInfo[key];
	}
}

function conditionallyAddPerson( theID , thePersonObj , theBlobNum = -1, theBlobDepth = -1) {
	var addToNextBatch = false;
		if (PeopleCollection[theID] && (PeopleCollection[theID]['TankStatus'] == "Full" || PeopleCollection[theID]['TankStatus'] == "FullDone")) {
		// no need to add this person to the collection or the array - they are already there !

		} else if (PeopleCollection[theID] && PeopleCollection[theID]['TankStatus'] != "Full" && PeopleCollection[theID]['TankStatus'] != "FullEnough" && PeopleCollection[theID]['TankStatus'] != "FullDone") {
			// no need to add this person to the array - they are already there !
			// but we DO need to update their info in the collection
			updatePersonInCollection(thePersonObj);
			PeopleCollection[theID]['TankStatus'] = "FullEnough";
			addToNextBatch = true;

		} else {
			// DO need to add this person to the Collection AND to the Array - not there at all apparently - or if so - not fully enough
			PeopleCollection[theID] = thePersonObj;
			AllPeopleArray.push(theID);														
			if (PeopleCollection[theID]){
				PeopleCollection[theID]['TankStatus'] = "FullEnough";
				addToNextBatch = true;
			}
				
		}	
		if (PeopleCollection[theID] && PeopleCollection[theID].blobNum && PeopleCollection[theID].blobNum < theBlobNum) {
			// don't need to revise the blobNum - low num wins
		} else if (PeopleCollection[theID] && PeopleCollection[theID].blobNum && PeopleCollection[theID].blobNum == theBlobNum && PeopleCollection[theID].blobDepth < theBlobDepth) {
			// don't need to revise the blobDepth - low num wins
		} else {
			if (PeopleCollection[theID]){
				PeopleCollection[theID].blobNum = theBlobNum;
				PeopleCollection[theID].blobDepth = theBlobDepth;
			} else {
				console.log("** WARNING ** - no object at PeopleCollection [ " + theID + " ]", "Trying to add blobNum = " + theBlobNum + " @ " + theBlobDepth + " depth");
			}
		}

		return addToNextBatch /*= true*/;
}

function addToNextBatchIfUnique ( nextBatch, newKey) {
	var tmpBatch = "," + nextBatch + ",";
	var whereInBatch = tmpBatch.indexOf(newKey);
	if (whereInBatch == -1 ) {
		return nextBatch + "," + newKey;
	} else {
		return nextBatch;
	}
}

function getDesiredAncestorsBasedOnType(whichFamilyMembers) {
	console.log("getDesiredAncestorsBasedOnType : AhnenArray = ",AhnenArray);
	var whichIDs = '';
	var XAncs4Mom = [3,6,7,13,14,15,26,27,29,30,31];
	var XAncs4Dad = [2,5,10,11,21,22,23];

	var dadID = AhnenArray[1];
	var momID = AhnenArray[1];

	console.log("getDesiredAncestorsBasedOnType : how2GrowAncestors", how2GrowAncestors);
	if (how2GrowAncestors == 'Xdirect') {
		
		for (var i = 0 ; i < XAncs4Dad.length ; i++) {
			let indx = XAncs4Dad[i];
			if(AhnenArray[indx] && AhnenArray[indx] > 0) {
				dadID += "," + AhnenArray[indx];
			}
		}
	} else	if (whichFamilyMembers == 'Father' || whichFamilyMembers == 'Parents' || whichFamilyMembers == 'FatherMother') {
		for (var i = 1 ; i < 5 ; i++) {
			let indx = 2**i;
			if(AhnenArray[indx] && AhnenArray[indx] > 0) {
				dadID = AhnenArray[indx];
			}
		}
		whichIDs = dadID;
	}
	if (how2GrowAncestors == 'Xdirect') {
		for (var i = 0 ; i < XAncs4Mom.length ; i++) {
			let indx = XAncs4Mom[i];
			if(AhnenArray[indx] && AhnenArray[indx] > 0) {
				momID += "," + AhnenArray[indx];
			}
		}
	} else	if (whichFamilyMembers == 'Mother' || whichFamilyMembers == 'Parents' || whichFamilyMembers == 'FatherMother') {
		for (var i = 2 ; i <= 5 ; i++) {
			let indx = 2**i - 1;
			if(AhnenArray[indx] && AhnenArray[indx] > 0) {
				momID = AhnenArray[indx];
			}
		}
		whichIDs = momID;
	}

	if (whichFamilyMembers == 'Father' ) {
		return dadID;
	} else if (whichFamilyMembers == 'Mother') {
		return momID;
	} else if ( whichFamilyMembers == 'Parents' || whichFamilyMembers == 'FatherMother') {
		return dadID + "," + momID;
	} else {
		return '';
	}

}

function resetAhnenArray(personID = 0) {
	AhnenArray = [];
	if (personID > 0) {
		AhnenArray[1] = personID;
	}

}

function updateAhnenArray(personID, ahnenNumber, whichFamilyLine = "primary") {
	// whichFamilyLine == primary | bio
	// console.log("AhnenArray [ " + ahnenNumber + " ] = ", personID );
	 // , "Parents:", PeopleCollection[personID].Father, PeopleCollection[personID].Mother);
	AhnenArray[ahnenNumber] = personID;
	if (PeopleCollection[personID] && ahnenNumber > 1) {
		if (ahnenNumber % 2 == 0) {
			if (!PeopleCollection[personID].Gender || (PeopleCollection[personID].Gender && PeopleCollection[personID].Gender != 'Male')) {
				PeopleCollection[personID].Gender = 'Male';
			}
		} else if (ahnenNumber % 2 == 1) {
			if (!PeopleCollection[personID].Gender || (PeopleCollection[personID].Gender && PeopleCollection[personID].Gender != 'Female')) {
				PeopleCollection[personID].Gender = 'Female';
			}
		}
	}
	if (whichFamilyLine == "bio" && PeopleCollection[personID] && PeopleCollection[personID].BioFather && PeopleCollection[personID].BioFather > 0) {
		updateAhnenArray(PeopleCollection[personID].BioFather, ahnenNumber*2, whichFamilyLine);
	} else if (PeopleCollection[personID] && PeopleCollection[personID].Father && PeopleCollection[personID].Father > 0) {
		updateAhnenArray(PeopleCollection[personID].Father, ahnenNumber*2, whichFamilyLine);
	}

	if (whichFamilyLine == "bio" && PeopleCollection[personID] && PeopleCollection[personID].BioMother && PeopleCollection[personID].BioMother > 0) {
		updateAhnenArray(PeopleCollection[personID].BioMother, ahnenNumber*2 + 1, whichFamilyLine);
	} else if (PeopleCollection[personID] && PeopleCollection[personID].Mother && PeopleCollection[personID].Mother > 0) {
		updateAhnenArray(PeopleCollection[personID].Mother, ahnenNumber*2 + 1 , whichFamilyLine);
	}
}

function doActualLoadingOfGrandparentsNow( IDsForGrandParentsToLoad) {

	console.log("doActualLoadingOfGrandparentsNow:",IDsForGrandParentsToLoad);
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php						

	var request2 = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// LOAD ALL THE INFO about the CENTRAL PERSON and ALL THEIR DIRECT RELATIVES / IMMEDIATE FAMILY MEMBERS (1 step from them)
		data: { 'action': 'getRelatives', 'appId': appID , 'keys': IDsForGrandParentsToLoad, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'getParents':'false','getSiblings':'false','getChildren':'false','getSpouses':'false', 'format': 'json' },
		
		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].items) {
					// Cycle through all the ITEMS
					for (var i = 0; i < data[0].items.length; i++) {
						if ( !data[0].items[i]  || !data[0].items[i].person  || !data[0].items[i].person.Name ) {
							// alert ("UNDEFINED  -> PRIVATE PROFILE");
							// tryAgainNewPersonID("undefined", WikiTree_UserName);
						} else {
							console.log("SOME DATA HERE !");
						
							thePerson = data[0].items[i].person;
							thePersonID = thePerson.Id;
							thePersonWikiID = thePerson.Name;

							if (thePerson.FirstName) {
								thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;
							}else if (thePerson.RealName) {
								thePersonName = thePerson.RealName + " " + thePerson.LastNameAtBirth;
							}

						
							addNameToTickerTape(thePersonName);

							thePerson['TankStatus'] = "some";
						// theLoadingMessage.innerHTML = " ... " + thePersonName + theLoadingMessage.innerHTML ;
						
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
						}
						
					}
					displayChartTree();	
				
					  
				} else {
					alert ("There is NO person data at all  - " + data[0].status);
					
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";

}
function loadGrandparentsNow( personID , ahnNum) {
	console.log("loadGrandparentsNow:",personID, ahnNum);
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// LOAD ALL THE INFO about the CENTRAL PERSON and ALL THEIR DIRECT RELATIVES / IMMEDIATE FAMILY MEMBERS (1 step from them)
		data: { 'action': 'getAncestors', 'appId': appID , 'key': personID, 'fields': "Id, Name, Father,Mother", 'depth':'1', 'format': 'json' },
		
		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].ancestors) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].ancestors[0]  || !data[0].ancestors[0].Id  || !data[0].ancestors[0].Name ) {
						alert ("loadGrandparentsNow: UNDEFINED personID (grandchild)  -> PRIVATE PROFILE");
						// tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {
						let IDsForGrandParentsToLoad = "";
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].items[0].person.Name+ " " + data[0].items[0].person.FirstName+ " " + data[0].items[0].person.LastNameAtBirth );

						// LOAD the INITIAL PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
						let thePerson = data[0].ancestors[0];
						let thePersonID = thePerson.Id;
						let thePersonWikiID = thePerson.Name;
						let theFather = null;
						let theMother = null;

						console.log("data[0].ancestors.length ", data[0].ancestors.length );
						console.log({thePerson});
						if (data[0].ancestors.length > 1) {
							let Parent1 = data[0].ancestors[1];
							console.log({Parent1});
							if (thePerson.Father == Parent1.Id) {
								 theFather = Parent1;
							} else {
								 theMother = Parent1;
							}
						}
						if (data[0].ancestors.length > 2) {
							let Parent2 = data[0].ancestors[2];
							console.log({Parent2});
							if (thePerson.Father == Parent2.Id) {
								 theFather = Parent2;
							} else {
								 theMother = Parent2;
							}
						}

						// console.log("The CHILD's PATERNAL grandparents are ", theFather.Father, theFather.Mother);
						// console.log("The CHILD's MATERNAL grandparents are ", theMother.Father, theMother.Mother);

						let loadDadGrandparentsNow = false;
						let loadMomGrandparentsNow = false;

						
						let ahnNum4Father = 2*ahnNum;
						let ahnNum4Mother = 2*ahnNum + 1;
						let ahnNum4FatherFather = 2*ahnNum4Father;
						let ahnNum4FatherMother = 2*ahnNum4Father + 1;
						let ahnNum4MotherFather = 2*ahnNum4Mother;
						let ahnNum4MotherMother = 2*ahnNum4Mother + 1;

						if (thePerson.Father < 0 && theFather ) {
							// The ORIGINAL Person (grandchild of people we're looking for) has a PRIVATE PERSON for a Father (hence ID in the negative zone)
							// BUT ... if TheFather object exists, then there's some hope that grandparents exist

							if (theFather.Father > 0) {
								// YAY - an available profile!  Woohoo!
								// PeopleCollection is going to use the raw AhnenNumber for these Private Profiles (since WikiTree ID #s are WAY larger - no chance of overlap - and - arrays don't like -ve indexes)
								PeopleCollection[ahnNum4Father ].Father = theFather.Father;
								console.log("Found FATHER FATHER");
								if (IDsForGrandParentsToLoad > "") {IDsForGrandParentsToLoad += ",";}
								IDsForGrandParentsToLoad += theFather.Father;

							} else {
								// BOO - we need to recurse this puppy and find the grandparents of the Father

								// FIRST though, let's make a shell for this Private Grandfather
								let privatePop = {"Id":ahnNum4FatherFather, "Name":"Private-" + ahnNum4FatherFather, "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Male","TankStatus":"null"};
								PeopleCollection[ ahnNum4FatherFather ] = privatePop;
								if (!PeopleCollection[ahnNum4Father ].Parents) {
									PeopleCollection[ahnNum4Father ].Parents = {ahnNum4FatherFather:privatePop};
								} else {
									PeopleCollection[ahnNum4Father ].Parents[ahnNum4FatherFather] = privatePop;
								}

								AhnenArray[ahnNum4FatherFather] = ahnNum4FatherFather;
								AllPeopleArray.push(ahnNum4FatherFather);

								loadDadGrandparentsNow = true;
							}

							

							if (theFather.Mother > 0) {
								// YAY - an available profile!  Woohoo!
								PeopleCollection[ahnNum4Father ].Mother = theFather.Mother;
								console.log("Found FATHER MOTHER");
								if (IDsForGrandParentsToLoad > "") {IDsForGrandParentsToLoad += ",";}
								IDsForGrandParentsToLoad += theFather.Mother;
							} else {
								// BOO - we need to recurse this puppy and find the grandparents of the Father

								// FIRST though, let's make a shell for this Private Grandfather
								let privatePop = {"Id":ahnNum4FatherMother, "Name":"Private-" + ahnNum4FatherMother, "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Male","TankStatus":"null"};
								PeopleCollection[ ahnNum4FatherMother ] = privatePop;
								if (!PeopleCollection[ahnNum4Father ].Parents) {
									PeopleCollection[ahnNum4Father ].Parents = [];
								}
								PeopleCollection[ahnNum4Father ].Parents[ahnNum4FatherMother] = privatePop;

								AhnenArray[ahnNum4FatherMother] = ahnNum4FatherMother;
								AllPeopleArray.push(ahnNum4FatherMother);

								loadDadGrandparentsNow = true;
							}

							if (loadDadGrandparentsNow == true) {
								console.log("WARNING WARNING: NEED TO LOAD DAD'S GRANDPARENTS NOW !!!!");
							}
					
						
						
						}

						if (thePerson.Mother < 0 && theMother ) {
							// The ORIGINAL Person (grandchild of people we're looking for) has a PRIVATE PERSON for a Father (hence ID in the negative zone)
							// BUT ... if TheFather object exists, then there's some hope that grandparents exist
							 
							if (theMother.Father > 0) {
								// YAY - an available profile!  Woohoo!
								// PeopleCollection is going to use the raw AhnenNumber for these Private Profiles (since WikiTree ID #s are WAY larger - no chance of overlap - and - arrays don't like -ve indexes)
								PeopleCollection[ahnNum4Mother ].Father = theMother.Father;
								console.log("Found MOTHER FATHER");
								if (IDsForGrandParentsToLoad > "") {IDsForGrandParentsToLoad += ",";}
								IDsForGrandParentsToLoad += theMother.Father;

							} else {
								// BOO - we need to recurse this puppy and find the grandparents of the Father

								// FIRST though, let's make a shell for this Private Grandfather
								let privatePop = {"Id":ahnNum4MotherFather, "Name":"Private-" + ahnNum4MotherFather, "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Male","TankStatus":"null"};
								PeopleCollection[ ahnNum4MotherFather ] = privatePop;
								if (! PeopleCollection[ahnNum4Mother ].Parents ) {
									PeopleCollection[ahnNum4Mother ].Parents = [];
								}
								PeopleCollection[ahnNum4Mother ].Parents[ahnNum4MotherFather] = privatePop;

								AhnenArray[ahnNum4MotherFather] = ahnNum4MotherFather;
								AllPeopleArray.push(ahnNum4MotherFather);

								loadMomGrandparentsNow = true;
							}

							

							if (theMother.Mother > 0) {
								// YAY - an available profile!  Woohoo!
								PeopleCollection[ahnNum4Mother ].Mother = theMother.Mother;
								console.log("Found MOTHER MOTHER");
								if (IDsForGrandParentsToLoad > "") {IDsForGrandParentsToLoad += ",";}
								IDsForGrandParentsToLoad += theMother.Mother;
							} else {
								// BOO - we need to recurse this puppy and find the grandparents of the Father

								// FIRST though, let's make a shell for this Private Grandfather
								let privatePop = {"Id":ahnNum4MotherMother, "Name":"Private-" + ahnNum4MotherMother, "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Male","TankStatus":"null"};
								PeopleCollection[ ahnNum4MotherMother ] = privatePop;

								// NEW
								if (! PeopleCollection[ahnNum4Mother ].Parents ) {
									PeopleCollection[ahnNum4Mother ].Parents = [];
								}								
								// END NEW

								PeopleCollection[ahnNum4Mother ].Parents[ahnNum4MotherMother] = privatePop;

								AhnenArray[ahnNum4MotherMother] = ahnNum4MotherMother;
								AllPeopleArray.push(ahnNum4MotherMother);

								loadMomGrandparentsNow = true;
							}

							if (loadMomGrandparentsNow == true) {
								console.log("WARNING WARNING: NEED TO LOAD MOM'S GRANDPARENTS NOW !!!!");
							}
					
						
						
						}

						// OK - now let's see what we have in our string of IDs to load up (the grandparents)
						if ( IDsForGrandParentsToLoad > "") {
							console.log("DEFINITELY NEED to LOAD UP ", IDsForGrandParentsToLoad);

							doActualLoadingOfGrandparentsNow( IDsForGrandParentsToLoad);



						} else {

							// OK - grandparents are all set ... so ... let's go ahead and display that chart, shall we?
							displayChartTree();	
						}



						// LOAD the PARENTS
						// let need2LoadGrandparentsASAP = false;
						// if (thePerson.Father) {
						// 	PeopleCollection[thePerson.Father] = thePerson.Parents[thePerson.Father];
						// 	AllPeopleArray.push(thePerson.Father);
						// 	AhnenArray[2] =  thePerson.Father;	 
						// 	PeopleCollection[thePerson.Father]['TankStatus'] = "Full";
						// 	// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePerson.Father].FirstName + " " + PeopleCollection[thePerson.Father].LastNameAtBirth + theLoadingMessage.innerHTML ;
						// 	addNameToTickerTape( PeopleCollection[thePerson.Father].FirstName + " " + PeopleCollection[thePerson.Father].LastNameAtBirth );
						// } else if (thePerson.Father == null) {
						// 	// going to use 2 as the fake WikiTree ID # for the private father
						// 	let privatePop = {"Id":2, "Name":"Private-2", "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Male","TankStatus":"null"};
						// 	PeopleCollection[ 2 ] = privatePop;
						// 	PeopleCollection[thePersonID].Parents["2"] = privatePop;

						// 	AhnenArray[2] = 2;
						// 	AllPeopleArray.push(2);
						// 	need2LoadGrandparentsASAP = true;
						// 	// addNameToTickerTape( PeopleCollection[2].FirstName + " " + PeopleCollection[2].LastNameAtBirth );
						// }
							
						// if (thePerson.Mother) {
						// 	PeopleCollection[thePerson.Mother] = thePerson.Parents[thePerson.Mother];
						// 	AllPeopleArray.push(thePerson.Mother);
						// 	AhnenArray[3] =  thePerson.Mother;
						// 	PeopleCollection[thePerson.Mother]['TankStatus'] = "Full";
						// 	// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePerson.Mother].FirstName + " " + PeopleCollection[thePerson.Mother].LastNameAtBirth + theLoadingMessage.innerHTML ;
						// 	addNameToTickerTape( PeopleCollection[thePerson.Mother].FirstName + " " + PeopleCollection[thePerson.Mother].LastNameAtBirth );
						// } else if (thePerson.Mother == null) {
						// 	// going to use 2 as the fake WikiTree ID # for the private Mother
						// 	let privateMum = {"Id":3, "Name":"Private-3", "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Female","TankStatus":"null"};
						// 	PeopleCollection[ 3 ] = privateMum;
						// 	PeopleCollection[thePersonID].Parents["3"] = privateMum;
							
						// 	AhnenArray[3] = 3;
						// 	AllPeopleArray.push(3);
						// 	need2LoadGrandparentsASAP = true;
						// }
				
						 
					}
					  
				} else {
					alert ("There is NO person data at all  - " + data[0].status);
					
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";

}


function goForthAndLoadPeople(WikiTree_UserName) {
	console.log("function goForthAndLoadPeople");
	let familyType = "primary";
	if (RelativesOfCentralPersonsNeeded.indexOf("AncestorsYmt") > -1) {
		familyType = "bio";
	}

	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theTickerTape = document.getElementById('TickerTape');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Loading Central Person and their immediate family members ...</B><BR>";
	theLoadingMessage.innerHTML = " ... ";
	theTickerTape.style.width = 1000;
	theTickerTape.style.height = 20;
	theTickerTape.innerHTML = "<text id=tapeText x=500 y=10>Adding names: </text>";

	tickerTapeIntervalID = setInterval(slideTickerTape, 100);
	if(appTipsArray && appTipsArray.length > 0) {
		startHowToTips();		
	}

	// alert("Set an interval " + tickerTapeIntervalID);

	// alert("Go FORTH .. for " + numGenerations + " generations");
	var theAppID = "testByClarke11007";
	if (appID > "") {
		theAppID = appID;
	}
	// let numGens = parametersArray[6];
	console.log("-->", theAppID, numGenerations);
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// LOAD ALL THE INFO about the CENTRAL PERSON and ALL THEIR DIRECT RELATIVES / IMMEDIATE FAMILY MEMBERS (1 step from them)
		data: { 'action': 'getPeople', 'appId': appID , 'keys': WikiTree_UserName,  'appId': appID , 'fields': "Id,Name,IsLiving,FirstName,MiddleName,LastNameAtBirth,LastNameCurrent,Derived.BirthNamePrivate,Nicknames,LastNameOther,RealName,Prefix,Suffix,BirthLocation,DeathLocation,Gender,BirthDate,DeathDate,BirthDateDecade,DeathDateDecade,Father,Mother,Privacy,Photo,Created,Manager,DataStatus,BioFather,BioMother", 'ancestors':numGenerations , 'format': 'json' },
		
		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				console.log("There is Data !");

				for (let key in data[0].people) {
					let thisPersonID = 0;
					let thisPerson = data[0].people[key];
					if (thisPerson.Id < 0) {
						thisPersonID = 0 - thisPerson.Id;
						thisPerson["Name"] = "Private1-" + thisPersonID;
						thisPerson.Id = thisPersonID;
						if (!thisPerson["Gender"]) {
							thisPerson["Gender"] = "Unknown";
						}
						if (!thisPerson["FirstName"]) {
							if (!thisPerson["RealName"]) {
								thisPerson["FirstName"] = "Private";
								thisPerson["RealName"] = "Private";
							} else {
								thisPerson["FirstName"] = thisPerson["RealName"];
							}
						}
					} else {
						thisPersonID = thisPerson.Id;
					}
					if (thisPerson.Mother && thisPerson.Mother < 0) {
						thisPerson.Mother  = thisPerson.Mother * -1;
					}
					if (thisPerson.Father && thisPerson.Father < 0) {
						thisPerson.Father  = thisPerson.Father * -1;
					}

					PeopleCollection[thisPersonID] = thisPerson;
					// console.log(thisPerson.Id, thisPerson.BirthNamePrivate, thisPerson.FirstName, thisPerson.Mother);
				}

				// SETUP the AHNEN TAFEL ARRAY
				AhnenArray = new Array(WikiTree_UserName, data[0].resultByKey[WikiTree_UserName].Id);
				// console.log(AhnenArray);
				updateAhnenArray( data[0].resultByKey[WikiTree_UserName].Id, 1, familyType); // use familyType variable for "bio" to building Ahnen Array if Ymt

				console.log(numGenerations, "gens", 2**numGenerations , 2**(numGenerations + 1) - 1, AhnenArray[2**numGenerations], AhnenArray[2**(numGenerations+1) - 1])	
				console.log((numGenerations+1), "gens", 2**(numGenerations+1) , 2**((numGenerations+1) + 1) - 1, AhnenArray[2**(numGenerations+1)], AhnenArray[2**((numGenerations+1)+1) - 1])	
				console.log((numGenerations+2), "gens", 2**(numGenerations+2) , 2**((numGenerations+2) + 1) - 1, AhnenArray[2**(numGenerations+2)], AhnenArray[2**((numGenerations+2)+1) - 1])	
				console.log((numGenerations+3), "gens", 2**(numGenerations+3) , 2**((numGenerations+3) + 1) - 1, AhnenArray[2**(numGenerations+3)], AhnenArray[2**((numGenerations+3)+1) - 1])	

				// ADD CODE HERE TO CHECK FOR ANcestorsYmt and IF SO then
				if (RelativesOfCentralPersonsNeeded.indexOf("AncestorsYmt") > -1) {
					// CHECK for endpoints (nth generation) to see if need to go further in either Y or mtDNA direction
					// THEN add function to retrieve further Y ancestors to the end point
					if (!AhnenArray[2**numGenerations]) {
						// NO Male Ancestor at the top end of the AhnenArray, therefore, no need to look further to see the EKA
					} else {
						console.log("NEED to find the earliest known Y-DNA ancestor");

						let thisYancestor = PeopleCollection[ AhnenArray[ 2**(numGenerations) ]];
						let hisPoppa = thisYancestor.BioFather || thisYancestor.Father;

						while (hisPoppa > 0) {
							if (PeopleCollection[hisPoppa]) {
								thisYancestor = PeopleCollection[ hisPoppa ];
								hisPoppa = thisYancestor.BioFather || thisYancestor.Father;
							} else {
								// we need to retrieve the profile for hisPoppa from the WikiTree API
								console.log("Need to retrieve the details for person # ", hisPoppa);
								goFurtherUpYorMTDNAline(hisPoppa, "Y", {ahnNum:2**numGenerations, familyType:familyType});

								hisPoppa = null;	

							}

						}


						// FINALLY ... redo the AhnenArray to include these new finds
						updateAhnenArray( AhnenArray[2**numGenerations], 2**numGenerations, familyType);  
					}

					// THEN add function to retrieve further mtDNA ancestors to the end point
					if (!AhnenArray[2**(numGenerations+1) - 1]) {
						// NO FEMALE Ancestor at the top end of the AhnenArray, therefore, no need to look further to see the EKA
					} else {
						console.log("NEED to find the earliest known mtDNA ancestor");

						let thisMTancestor = PeopleCollection[ AhnenArray[ 2**(numGenerations+1) - 1 ]];
						let herMamma = thisMTancestor.BioMother || thisMTancestor.Mother;

						while (herMamma > 0) {
							if (PeopleCollection[herMamma]) {
								thisMTancestor = PeopleCollection[ herMamma ];
								herMamma = thisMTancestor.BioMother || thisMTancestor.Mother;
							} else {
								// we need to retrieve the profile for herMamma from the WikiTree API
								console.log("Need to retrieve the details for person # ", herMamma);
								goFurtherUpYorMTDNAline(herMamma, "mt",{ahnNum:2**(numGenerations+1) - 1, familyType:familyType});

								herMamma = null;	

							}

						}

						// FINALLY ... redo the AhnenArray to include these new finds
						updateAhnenArray( AhnenArray[2**(numGenerations+1) - 1], 2**(numGenerations+1) - 1, familyType);  
					}

				}



				
				console.log("goForthAndLoadPeople",AhnenArray[2],AhnenArray[3]);

				let relativeName = ['kid','self','Father','Mother','Pat Grandfather','Pat Grandmother','Mat Grandfather','Mat Grandmother','Great-Grandfather','Great-Grandmother','Great-Grandfather','Great-Grandmother','Great-Grandfather','Great-Grandmother','Great-Grandfather','Great-Grandmother'];

				for (var a = 1; a < 16; a++) {

					let thisAhnenPeepID = AhnenArray[a + 1];
					if (PeopleCollection[thisAhnenPeepID] && PeopleCollection[thisAhnenPeepID].Name.indexOf("Private") > -1) {
						PeopleCollection[thisAhnenPeepID]['LastNameAtBirth'] = relativeName[a + 1];
						console.log("Issue with:",PeopleCollection[thisAhnenPeepID]);
					}

					if (PeopleCollection[thisAhnenPeepID] && PeopleCollection[thisAhnenPeepID].Gender == "Unknown") {
						PeopleCollection[thisAhnenPeepID].Gender = ( a % 2 == 0 ? "Female" : "Male");
					}
		 
				}


				displayChartTree();	

			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	}); 

}

function goFurtherUpYorMTDNAline(parentToRetrieve, YorMT = "mt", updateAhnenArrayParameters) {
	request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		
		data: { 'action': 'getPerson', 'appId': theAppID , 'key': parentToRetrieve , 'fields': "Id,Name,IsLiving,FirstName,MiddleName,LastNameAtBirth,LastNameCurrent,Derived.BirthNamePrivate,Nicknames,LastNameOther,RealName,Prefix,Suffix,BirthLocation,DeathLocation,Gender,BirthDate,DeathDate,BirthDateDecade,DeathDateDecade,Father,Mother,Privacy,Photo,Created,Manager,DataStatus,BioFather,BioMother", 'format': 'json' },

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			// alert(theJason);
			if (data[0]) {
				// alert ("There is data");
				if (data[0].person) {
				// alert ("in the ancestors ...");
					// if (ThePerson.Name == theDebugID) {alert("Success - in investigateSurname function! - line 987");}
					var NewPerson = data[0].person;
					PeopleCollection[NewPerson.Id] = NewPerson;

					if (YorMT == "mt") {
						parentToRetrieve = NewPerson.BioMother || NewPerson.Mother;
					} else {
						parentToRetrieve = NewPerson.BioFather || NewPerson.Father;
					}
					console.log("Next - need to retrieve ", parentToRetrieve);
					if (parentToRetrieve > 0) {
						goFurtherUpYorMTDNAline(parentToRetrieve, YorMT, updateAhnenArrayParameters);
					} else {
						displayChartTree();	
					}
				} else {
					parentToRetrieve = null;
				}

			} else {
					parentToRetrieve = null;
				}
			
		},
		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			// alert('OOPS - I missed this time! - ' + status);
			console.log("Something went wrong trying to climb the mtDNA tree");
		}
	});  // end var request";
}


function goForthAndLoadCentralPerson(WikiTree_UserName) {
	console.log("goForthAndLoadCentralPerson:",WikiTree_UserName);
	// global includeParentsInNextGen;
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theTickerTape = document.getElementById('TickerTape');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Loading Central Person and their immediate family members ...</B><BR>";
	theLoadingMessage.innerHTML = " ... ";
	theTickerTape.style.width = 1000;
	theTickerTape.style.height = 20;
	theTickerTape.innerHTML = "<text id=tapeText x=500 y=10>Adding names: </text>";

	tickerTapeIntervalID = setInterval(slideTickerTape, 100);
	if(appTipsArray && appTipsArray.length > 0) {
		startHowToTips();		
	}

	// alert("Set an interval " + tickerTapeIntervalID);

	// alert("Go FORTH .. for " + numGenerations + " generations");
	
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// LOAD ALL THE INFO about the CENTRAL PERSON and ALL THEIR DIRECT RELATIVES / IMMEDIATE FAMILY MEMBERS (1 step from them)
		data: { 'action': 'getRelatives', 'appId': appID , 'keys': WikiTree_UserName, 'fields': "Id,Name,IsLiving,FirstName,MiddleName,LastNameAtBirth,LastNameCurrent,Nicknames,LastNameOther,RealName,Prefix,Suffix,BirthLocation,DeathLocation,Gender,BirthDate,DeathDate,Father,Mother,Privacy,Photo,Created,Manager,DataStatus", 'getParents':'true','getSiblings':'true','getChildren':'true','getSpouses':'true', 'format': 'json' },
		
		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].items) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].items[0]  || !data[0].items[0].person  || !data[0].items[0].person.Name ) {
						// alert ("UNDEFINED  -> PRIVATE PROFILE");
						tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {

						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].items[0].person.Name+ " " + data[0].items[0].person.FirstName+ " " + data[0].items[0].person.LastNameAtBirth );

						// LOAD the INITIAL PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
						thePerson = data[0].items[0].person;

						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;

						if (thePerson.FirstName) {
							thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;
						}else if (thePerson.RealName) {
							thePersonName = thePerson.RealName + " " + thePerson.LastNameAtBirth;
						}

						thePrimaryPersonName = thePersonName;
						swapHeader("big", thePersonName);
						addNameToTickerTape(thePersonName);

						thePerson['TankStatus'] = "Full";
						// theLoadingMessage.innerHTML = " ... " + thePersonName + theLoadingMessage.innerHTML ;
						
						PeopleCollection[thePersonID] = thePerson;
						AllPeopleArray.push(thePersonID);
						AhnenArray = new Array(thePersonWikiID, thePersonID);						

						console.log("load thePerson.Father:", thePerson.Father);
						console.log("load thePerson.Mother:", thePerson.Mother);
						// LOAD the PARENTS
						let need2LoadGrandparentsASAP = false;
						if (thePerson.Father) {
							PeopleCollection[thePerson.Father] = thePerson.Parents[thePerson.Father];
							AllPeopleArray.push(thePerson.Father);
							AhnenArray[2] =  thePerson.Father;	 
							PeopleCollection[thePerson.Father]['TankStatus'] = "Full";
							// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePerson.Father].FirstName + " " + PeopleCollection[thePerson.Father].LastNameAtBirth + theLoadingMessage.innerHTML ;
							addNameToTickerTape( PeopleCollection[thePerson.Father].FirstName + " " + PeopleCollection[thePerson.Father].LastNameAtBirth );
						} else if (thePerson.Father == null) {
							// going to use 2 as the fake WikiTree ID # for the private father
							let privatePop = {"Id":2, "Name":"Private-2", "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Male","TankStatus":"null"};
							PeopleCollection[ 2 ] = privatePop;
							if (PeopleCollection[thePersonID]) {
								if (PeopleCollection[thePersonID].Parents) {
									PeopleCollection[thePersonID].Parents["2"] = privatePop;
								} else {
									PeopleCollection[thePersonID].Parents = [];
									PeopleCollection[thePersonID].Parents["2"] = privatePop;
								}
							} else {
								console.log("WARNING:  No PeopleCollection[thePersonID] for ", thePersonID);
							}


							AhnenArray[2] = 2;
							AllPeopleArray.push(2);
							need2LoadGrandparentsASAP = true;
							// addNameToTickerTape( PeopleCollection[2].FirstName + " " + PeopleCollection[2].LastNameAtBirth );
						}
							
						if (thePerson.Mother) {
							PeopleCollection[thePerson.Mother] = thePerson.Parents[thePerson.Mother];
							AllPeopleArray.push(thePerson.Mother);
							AhnenArray[3] =  thePerson.Mother;
							PeopleCollection[thePerson.Mother]['TankStatus'] = "Full";
							// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePerson.Mother].FirstName + " " + PeopleCollection[thePerson.Mother].LastNameAtBirth + theLoadingMessage.innerHTML ;
							addNameToTickerTape( PeopleCollection[thePerson.Mother].FirstName + " " + PeopleCollection[thePerson.Mother].LastNameAtBirth );
						} else if (thePerson.Mother == null) {
							// going to use 2 as the fake WikiTree ID # for the private Mother
							let privateMum = {"Id":3, "Name":"Private-3", "FirstName":"Private","LastNameAtBirth":"Person","BirthDate":"Private","Gender":"Female","TankStatus":"null"};
							PeopleCollection[ 3 ] = privateMum;
							PeopleCollection[thePersonID].Parents["3"] = privateMum;
							
							AhnenArray[3] = 3;
							AllPeopleArray.push(3);
							need2LoadGrandparentsASAP = true;
						}
				
						

						// LOAD the SIBLINGS
						if (thePerson.Siblings) {
							for (var key in thePerson.Siblings) {
								if (key && key > 0) {
									// key == ID # for a SIBLING
									PeopleCollection[key] = thePerson.Siblings[key];
									AllPeopleArray.push(key);
									// NO Ahnentafel # for a Sibling
									
									// ADD a special field for SIBLINGS to determine type of sibling
									thePerson.Siblings[key]['SiblingType'] = calcSiblingType(thePerson, thePerson.Siblings[key]);
									thePerson.Siblings[key]['TankStatus'] = "Full";
									// theLoadingMessage.innerHTML = " ... " + PeopleCollection[key].FirstName + " " + PeopleCollection[key].LastNameAtBirth + theLoadingMessage.innerHTML ;
									addNameToTickerTape( PeopleCollection[key].FirstName + " " + PeopleCollection[key].LastNameAtBirth );
								}
							}
						}

						// LOAD the SPOUSES
						if (thePerson.Spouses) {
							for (var key in thePerson.Spouses) {
								if (key && key > 0) {
									// key == ID # for a SIBLING
									PeopleCollection[key] = thePerson.Spouses[key];
									AllPeopleArray.push(key);
									// NO Ahnentafel # for a Spouse
									thePerson.Spouses[key]['TankStatus'] = "Full";
									// theLoadingMessage.innerHTML = " ... " + PeopleCollection[key].FirstName + " " + PeopleCollection[key].LastNameAtBirth + theLoadingMessage.innerHTML ;
									addNameToTickerTape( PeopleCollection[key].FirstName + " " + PeopleCollection[key].LastNameAtBirth );
								}
							}
						}

						// LOAD the CHILDREN
						if (thePerson.Children) {
							for (var key in thePerson.Children) {
								if (key && key > 0) {
									// key == ID # for a SIBLING
									PeopleCollection[key] = thePerson.Children[key];
									AllPeopleArray.push(key);
									// NO Ahnentafel # for a Spouse
									thePerson.Children[key]['TankStatus'] = "Full";
									// theLoadingMessage.innerHTML = " ... " + PeopleCollection[key].FirstName + " " + PeopleCollection[key].LastNameAtBirth + theLoadingMessage.innerHTML ;
									addNameToTickerTape( PeopleCollection[key].FirstName + " " + PeopleCollection[key].LastNameAtBirth );
								}
							}
						}
						// for debug purposes : 
						// updateLoadingProgress(2);
						// updateLoadingProgresxs(5, theNextBatchOfIDs);

						// alert(lilAppName);

						// CHECK FOR BIO FATHER and BIO MOTHER

						
						var requestBio = $.ajax({
								url: API_URL,
								crossDomain: true,
								xhrFields: { withCredentials: true },
								type: 'POST',
								dataType: 'json',
								
								//data: { 'action': 'getPerson', 'key': primaryID, 'fields': "Id, Name, FirstName, MiddleName, IsLiving, LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'format': 'json' },
								data: { 'action': 'getPeople', 'appId': appID , 'keys': thePersonID ,'fields': "Id,Name,BioFather,BioMother,DataStatus", 'format': 'json' },

								// On successful POST return, check our data. Note from that data whether the login itself was
								// successful (setting session cookies if so). Call the user callback function when done.
								success: function(data) { 
									// alert("Success - in ready function!");						 
									var theJasonBio = JSON.stringify(data);
									// alert(theJason);

										
										
										// alert ("in the ancestors ...");
											// if (ThePerson.Name == theDebugID) {alert("Success - in investigateSurname function! - line 987");}
											

									if (data[0]) {
										// alert ("There is data");
																			

										if (data[0].people) {
											var Person0 = data[0].people[thePersonID];
											if(Person0.BioFather) {
												PeopleCollection[thePersonID].BioFather = Person0.BioFather;
											}
											if(Person0.BioMother) {
												PeopleCollection[thePersonID].BioMother = Person0.BioMother;
											}
										}

									}

								}
							});





						// START the CYCLE by next finding all the ANCESTORS of the CENTRAL PERSON
						// SPECIAL CASE for EKA and DNAmatrix & Xfriends
						if (how2GrowAncestors == "direct" || how2GrowAncestors == "Xdirect" || lilAppName == 'EKA' || lilAppName == 'DNAmatrix' ) {
							XdirectNumGenLeft = 1.0*theNumGens - 3;
							goFurtherAndLoadDirectAncestorIDs(WikiTree_UserName) 
						} else if (how2GrowAncestors == 'none') {
							console.log("need2LoadGrandparentsASAP = " + need2LoadGrandparentsASAP);
							if (need2LoadGrandparentsASAP == true) {
								loadGrandparentsNow( WikiTree_UserName , 1);
							} else {
								displayChartTree();	
							}

						} else {
							goFurtherAndLoadAncestorIDs(WikiTree_UserName) 
						}

						// AFTER we load the Ancestor IDS, the next steps will be to:
						// goGetAndLoadAncestorData ( allAncestorsIDs)

						// THEN .. if we are in an app that requires DEPTH beyond just the PARENTS, 
						// goWideAndLoadAncestorsRelatives( allAncestorsIDs );

						// FINALLY ... if the original NumOfGens entered is greater than the MaxInitialAllowableNumOfGens, we 
						// goYeFurtherAndLoadMoreAncestorData()

					}
					  
				} else {
					alert ("There is NO person data at all  - " + data[0].status);
					tryAgainNewPersonID(data[0].status, WikiTree_UserName);
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
	

}			

function goFurtherAndLoadAncestorIDs(WikiTree_UserName) {
	console.log("goFurtherAndLoadAncestorIDs:",WikiTree_UserName , " for " + numGenerations + " generations");
	// global includeParentsInNextGen;
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	// alert("Go FURTHER .. for " + numGenerations + " generations");
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Finding Ancestors of Central Person ...</B><BR>";
	// theLoadingMessage.innerHTML = " ... <BR>" + theLoadingMessage.innerHTML;
	
								 
	// alert("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log("includeParentsInNextGen = " + includeParentsInNextGen)			;
	// console.log("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;

	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		data: { 'action': 'getAncestors', 'appId': appID , 'key': WikiTree_UserName, 'fields': "Id,Name,FirstName,IsLiving,Gender,LastNameAtBirth,Father,Mother,BioFather,BioMother,DataStatus",'depth':numGenerations, 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].ancestors) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].ancestors[0] ) {
						alert ("This person has no Ancestors");
						// tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].ancestors[0].person.Name+ " " + data[0].ancestors[0].person.FirstName+ " " + data[0].ancestors[0].person.LastNameAtBirth );

						
					  var theNextBatchOfIDs = '0';
					  for (var ancNum = 0; ancNum < data[0].ancestors.length; ancNum++) {
						// LOAD the INITIAL PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
						thePerson = data[0].ancestors[ancNum];
						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;
						thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;
						console.log("Further - ancNum # " + ancNum, thePersonID, thePersonWikiID, thePersonName);
						if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] == "Full") {
							// no need to add this person to the collection or the array - they are already there !
						} else if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] != "Full") {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "Started";
						} else {
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
							theNextBatchOfIDs += "," + thePersonID;
							PeopleCollection[thePersonID]['TankStatus'] = "Started";
						}						
						// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth + theLoadingMessage.innerHTML ;
						addNameToTickerTape( PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth );
					  }						


						// AhnenArray[5] = AllPeopleArray[5]; // just testing ...
						// AhnenArray[7] = "No one in particular";
						// updateLoadingProgress(4);
						// alert("HERE");
						// updateLoadingProgress(5, theNextBatchOfIDs);

						updateAhnenArray(AhnenArray[1] , 1);
						// START the CYCLE of LOADING UPWARDS and/or OUTWARDS
						// alert("GET");
						goGetAndLoadAncestorData(theNextBatchOfIDs.replace("0,","") ) // Batch , GenNum, Depth Num
						// alert("LOADEDED");
					}
					  
				} else {
					alert ("There is NO person data at all  - " + data[0].status);
					tryAgainNewPersonID(data[0].status, WikiTree_UserName);
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
	

}			

function goFurtherAndLoadDirectAncestorIDs(WikiTree_UserName) {
	console.log("goFurtherAndLoadDirectAncestorIDs:",WikiTree_UserName,"for " + numGenerations + " generations");
	// global includeParentsInNextGen;
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	// alert("Go FURTHER DIRECT .. for " + FamilyMembers2BecomeNextGenOfCentralPersons + " generations");
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Finding Ancestors of Central Person ...</B><BR>";
	// theLoadingMessage.innerHTML = " ... <BR>" + theLoadingMessage.innerHTML;
	
	// alert("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log("includeParentsInNextGen = " + includeParentsInNextGen)			;
	// console.log("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;

	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		data: { 'action': 'getAncestors', 'appId': appID , 'key': WikiTree_UserName, 'fields': "Id,Name,FirstName,RealName,IsLiving,Gender,LastNameAtBirth,Father,Mother,BirthDate,BirthLocation,DeathDate,DeathLocation,DataStatus,BioMother,BioFather",'depth':4, 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].ancestors) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].ancestors[0] ) {
						alert ("This person has no Ancestors");
						// tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].ancestors[0].person.Name+ " " + data[0].ancestors[0].person.FirstName+ " " + data[0].ancestors[0].person.LastNameAtBirth );

						
					  var theNextBatchOfIDs = '0';

					  let tmpAncArray = [];
					  let tmpAhnT = [0, data[0].ancestors[0].Id, data[0].ancestors[0].Father, data[0].ancestors[0].Mother];
					  let tmpAhnTindex = [-1, 0];
					  for (var ancNum = 0; ancNum < data[0].ancestors.length; ancNum++) {
					  	thePerson = data[0].ancestors[ancNum];
					  	tmpAncArray.push([thePerson.Id, thePerson.Father, thePerson.Mother] );	
					  }

					  for (var ancNum = 0; ancNum < data[0].ancestors.length; ancNum++) {
					  	for  (var n = 2; n < 4; n++) {
					  		if (tmpAncArray[ancNum][0] == tmpAhnT[n]) {
					  			let thePerson = data[0].ancestors[ancNum];
					  			tmpAhnTindex[n] = ancNum;
					  			tmpAhnT[ 2*n ] = thePerson.Father;
					  			tmpAhnT[ 2*n + 1 ] = thePerson.Mother;
					  		}
					  	}
					  }

					for (var ancNum = 0; ancNum < data[0].ancestors.length; ancNum++) {
					  	for  (var n = 4; n < 8; n++) {
					  		if (tmpAncArray[ancNum][0] == tmpAhnT[n]) {
					  			let thePerson = data[0].ancestors[ancNum];
					  			tmpAhnTindex[n] = ancNum;
					  			tmpAhnT[ 2*n ] = thePerson.Father;
					  			tmpAhnT[ 2*n + 1 ] = thePerson.Mother;
					  		}
					  	}
					  }

					  for (var ancNum = 0; ancNum < data[0].ancestors.length; ancNum++) {
					  	for  (var n = 8; n < 16; n++) {
					  		if (tmpAncArray[ancNum][0] == tmpAhnT[n]) {
					  			let thePerson = data[0].ancestors[ancNum];
					  			tmpAhnTindex[n] = ancNum;
					  			tmpAhnT[ 2*n ] = thePerson.Father;
					  			tmpAhnT[ 2*n + 1 ] = thePerson.Mother;
					  		}
					  	}
					  }

					  let relativeName = ['kid','self','Father','Mother','Pat Grandfather','Pat Grandmother','Mat Grandfather','Mat Grandmother','Great-Grandfather','Great-Grandmother','Great-Grandfather','Great-Grandmother','Great-Grandfather','Great-Grandmother','Great-Grandfather','Great-Grandmother'];
					  for (var a = 1; a < 16; a++) {
					  	if (tmpAhnTindex[a] && tmpAhnTindex[a] > 0 && tmpAhnT[a] && tmpAhnT[a] < 0) {
					  		let thePersonNum =  tmpAhnTindex[a] ;
					  		let theChildNum =  tmpAhnTindex[ Math.floor(a/2) ] ;
					  		console.log("Further - we need to fix ", data[0].ancestors[thePersonNum])

					  		data[0].ancestors[ thePersonNum ].Id = a;
					  		data[0].ancestors[ thePersonNum ]['Name'] = "Private-" + a;
					  		data[0].ancestors[ thePersonNum ]['FirstName'] = "Private";
					  		data[0].ancestors[ thePersonNum ]['LastNameAtBirth'] = relativeName[a];
					  		if (a % 2 == 0) {
					  			data[0].ancestors[ thePersonNum ]['Gender'] = "Male";	
					  			data[0].ancestors[ theChildNum ].Father = a;
					  		} else {
					  			data[0].ancestors[ thePersonNum ]['Gender'] = "Female";	
					  			data[0].ancestors[ theChildNum ].Mother = a;
					  		}
					  	}
					  }

					  // console.log("Further Direct : tmpAncArray = ", tmpAncArray);
					  // console.log("Further Direct : tmpAhnT = ", tmpAhnT);
					  // console.log("Further Direct : tmpAhnTindex = ", tmpAhnTindex);

					  for (var ancNum = 0; ancNum < data[0].ancestors.length; ancNum++) {
						// LOAD the INITIAL PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
						thePerson = data[0].ancestors[ancNum];
						if (thePerson.Id < 0) {
							console.log("Further issue ? ", ancNum, thePerson);
							thePerson.Name = "Private-" + Math.abs(thePerson.Id);
							thePerson.Id = Math.abs(thePerson.Id);
						}
						thePerson.Mother = thePerson.Mother;
						thePerson.Father = thePerson.Father;
						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;
						thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;
						if (thePerson.FirstName == undefined) {
							thePersonName = thePerson.RealName + " " + thePerson.LastNameAtBirth;
						}
						// console.log("Further Direct - ancNum # " + ancNum, thePersonID, thePersonWikiID, thePersonName);

						if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] == "Full") {
							// no need to add this person to the collection or the array - they are already there !
							// if (thePerson.Father > 0) {PeopleCollection[thePersonID]['Father'] = thePerson.Father;}
							// if (thePerson.Mother > 0) {PeopleCollection[thePersonID]['Mother'] = thePerson.Mother;}

							// console.log("Further IGNORING :", thePersonID, thePerson.Mother, PeopleCollection[thePersonID].Mother,  thePerson, PeopleCollection[thePersonID]);
							if (thePerson.Mother > 0) {
								PeopleCollection[thePersonID].Mother = thePerson.Mother;
							}
							if (thePerson.Father > 0) {
								PeopleCollection[thePersonID].Father = thePerson.Father;
							}
						} else if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] != "Full") {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							// console.log("Further UPDATING PeopleCollection :", thePersonID, thePerson);
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "Started";
						} else {
							// console.log("Further adding to PeopleCollection :", thePersonID, thePerson);
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
							// theNextBatchOfIDs += "," + thePersonID;
							PeopleCollection[thePersonID]['TankStatus'] = "Started";
						}						
						// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth + theLoadingMessage.innerHTML ;
						addNameToTickerTape( PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth );
					  }						


					  console.log("Further adventures of 1, 2 and 3, 5 ", PeopleCollection[AhnenArray[1]], PeopleCollection[2], PeopleCollection[3], PeopleCollection[5]);
						// AhnenArray[5] = AllPeopleArray[5]; // just testing ...
						// AhnenArray[7] = "No one in particular";
						// updateLoadingProgress(4);
						// alert("HERE");
						// updateLoadingProgress(5, theNextBatchOfIDs);

						updateAhnenArray(AhnenArray[1] , 1);
						console.log("FamilyMembers2BecomeNextGenOfCentralPersons", FamilyMembers2BecomeNextGenOfCentralPersons);
						theNextBatchOfIDs = getDesiredAncestorsBasedOnType(FamilyMembers2BecomeNextGenOfCentralPersons);
						console.log("theNextBatchOfIDs", theNextBatchOfIDs);
						// START the CYCLE of LOADING UPWARDS and/or OUTWARDS
						// alert("GET");

						goGetAndLoadDirectAncestorData(theNextBatchOfIDs  ); // Batch , GenNum, Depth Num
						// alert("LOADEDED");
						console.log("Further - AhnenArray - final answer ?", AhnenArray);
					}
					  
				} else {
					alert ("There is NO person data at all  - " + data[0].status);
					tryAgainNewPersonID(data[0].status, WikiTree_UserName);
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
}				

function goGetAndLoadDirectAncestorData (BatchOfIDs) {
	console.log("** goGetAndLoadDirectAncestorData", BatchOfIDs);
	
	// global includeParentsInNextGen;				
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	var whichParent = FamilyMembers2BecomeNextGenOfCentralPersons;
	console.log("theNumGens",theNumGens,XdirectNumGenLeft);

	if ( how2GrowAncestors == "Xdirect") {
		XdirectNumGenLeft -= 1;								 
		if (XdirectNumGenLeft <= 0) {
			BatchOfIDs = '';
		}
	}


	if (!BatchOfIDs || BatchOfIDs == '') {
		// nowhere else to go
		updateAhnenArray(AhnenArray[1] , 1);
		displayChartTree();
		return false;
	} else {
		// should be good with BatchfOfIDs

	}
	// console.log("Go WIDE .. "  + howDeep + " degrees | currently @ " + currentDepth + " | loading " + BatchOfIDs);

	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Going Directly up the Tree  ......</B><BR>";
	// theLoadingMessage.innerHTML = " ... <BR>" + theLoadingMessage.innerHTML;
								 
	// alert("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log("includeParentsInNextGen = " + includeParentsInNextGen)			;
	// console.log("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log({ 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' });
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// data: { 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'format': 'json' },
		data: { 'action': 'getRelatives', 'appId': appID , 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, Gender, FirstName,  LastNameAtBirth, LastNameCurrent, Gender, BirthDate, DeathDate,BirthLocation, DeathLocation,Father,Mother,DataStatus", 'getParents':1, 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].items) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].items[0]  || !data[0].items[0].person  || !data[0].items[0].person.Id ) {
						// alert ("UNDEFINED  -> PRIVATE PROFILE");
						tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {

						// goForthAndLoadCentralPerson(WikiTree_UserName);
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].items[0].person.Name+ " " + data[0].items[0].person.FirstName+ " " + data[0].items[0].person.LastNameAtBirth );

					  // START FRESH for the NEXT BATCH of IDs	
					  var theNextBatchOfIDs = '0';
					  // console.log("whichParent",whichParent);
					  // console.log("alsoAddParentsOfNextGen",alsoAddParentsOfNextGen);
					  // console.log("whichParent",whichParent);
					  // console.log("whichParent",whichParent);
					  for (var itemNum = 0; itemNum < data[0].items.length; itemNum++) {
						// LOAD the PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
					  	 
						thePerson = data[0].items[itemNum].person;
						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;
						thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;
						console.log(thePersonName + " " + thePerson.BirthDate);
						if (PeopleCollection[thePersonID] && (PeopleCollection[thePersonID]['TankStatus'] == "Full" || PeopleCollection[thePersonID]['TankStatus'] == "FullDone")) {
							// no need to add this person to the collection or the array - they are already there !

						} else if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] != "Full" && PeopleCollection[thePersonID]['TankStatus'] != "FullEnough" && PeopleCollection[thePersonID]['TankStatus'] != "FullDone") {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";
						} else {
							// DO need to add this person to the Collection AND to the Array - not there at all apparently - or if so - not fully enough
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
							// theNextBatchOfIDs += "," + thePersonID;							
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";
						}						
						// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth + theLoadingMessage.innerHTML ;
						addNameToTickerTape( PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth );


						// AhnenArray = new Array(thePersonWikiID, thePersonID);						
						var addAnother = false;

						// LOAD the PARENTS
						
						if ((whichParent == 'Father' || whichParent == 'Parents' || whichParent == 'FatherMother')  && thePerson.Gender == 'Male' && thePerson.Father && alsoAddParentsOfNextGen && thePerson.Parents && thePerson.Parents[thePerson.Father]) {

							if (how2GrowAncestors == 'Xdirect') {
								addAnother = conditionallyAddPerson( thePerson.Mother , thePerson.Parents[thePerson.Mother] );
								console.log("Add Mother ? ", addAnother);
								if (addAnother) {
									// theNextBatchOfIDs += "," + thePerson.Mother;
									theNextBatchOfIDs += "," + thePerson.Mother;
								}

							} else {
								addAnother = conditionallyAddPerson( thePerson.Father , thePerson.Parents[thePerson.Father] );
								console.log("Add Father ? ", addAnother);
								if (addAnother) {
									// theNextBatchOfIDs += "," + thePerson.Father;
									theNextBatchOfIDs += "," + thePerson.Father;
								}
							}


						}

						if ((whichParent == 'Mother' || whichParent == 'Parents' || whichParent == 'FatherMother')   && thePerson.Gender == 'Female' && thePerson.Mother && alsoAddParentsOfNextGen && thePerson.Parents[thePerson.Mother]) {
							addAnother = conditionallyAddPerson( thePerson.Mother , thePerson.Parents[thePerson.Mother] );
							console.log("Add Mother ? ", addAnother);
							if (addAnother) {
								// theNextBatchOfIDs += "," + thePerson.Mother;
								theNextBatchOfIDs += "," +  thePerson.Mother;
							}
							if (how2GrowAncestors == 'Xdirect') {
								addAnother = conditionallyAddPerson( thePerson.Father , thePerson.Parents[thePerson.Father] );
								console.log("Add Father ? ", addAnother);
								if (addAnother) {
									// theNextBatchOfIDs += "," + thePerson.Father;
									theNextBatchOfIDs += "," + thePerson.Father;
								}

							}
						}
					
					 
						
					}
			  	  }
				  
				  // updateLoadingProgress(5, theNextBatchOfIDs);
				  // updateLoadingProgress(2);

				  // if (currentDepth < howDeep)  {
				  // 	currentDepth++;
				  goGetAndLoadDirectAncestorData(theNextBatchOfIDs) ;
				  // } else {
				  // 	displayChartTree();	
				  // }
					  
				} else {
					if (BatchOfIDs == '0') {
						// means that we were passed NO ancestors to fill out - implying they are already FULL up and don't need retrieval - yay
						// CARRY ON to the NEXT PHASE PLEASE !
						displayChartTree();	
					} else {
						alert ("There is NO person data at all  - " + data[0].status);
						tryAgainNewPersonID(data[0].status, WikiTree_UserName);
					}
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
}	
	

function goGetAndLoadAncestorData(BatchOfIDs) {
	console.log("goGetAndLoadAncestorData", BatchOfIDs);
	// global includeParentsInNextGen;				
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	// alert("Go GET LOADED ..");
	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Filling out the Ancestors Data ......</B><BR>";
	// theLoadingMessage.innerHTML = " ... <BR>" + theLoadingMessage.innerHTML;

								 
	// alert("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log("includeParentsInNextGen = " + includeParentsInNextGen)			;
	// console.log("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log({ 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' });
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		data: { 'action': 'getRelatives', 'appId': appID , 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'format': 'json' },
		// data: { 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].items) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].items[0]  || !data[0].items[0].person  || !data[0].items[0].person.Id ) {
						// alert ("UNDEFINED  -> PRIVATE PROFILE");
						tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {

						// goForthAndLoadCentralPerson(WikiTree_UserName);
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].items[0].person.Name+ " " + data[0].items[0].person.FirstName+ " " + data[0].items[0].person.LastNameAtBirth );

					  // START FRESH for the NEXT BATCH of IDs	
					  var theNextBatchOfIDs = '0';
					  for (var itemNum = 0; itemNum < data[0].items.length; itemNum++) {
						// LOAD the PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
					  	 
						thePerson = data[0].items[itemNum].person;
						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;
						thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;

						if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] == "Full") {
							// no need to add this person to the collection or the array - they are already there !

						} else if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] != "Full" && PeopleCollection[thePersonID]['TankStatus'] != "FullEnough") {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "FullEnough";
						} else {
							// DO need to add this person to the Collection AND to the Array - not there at all apparently - or if so - not fully enough
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
							theNextBatchOfIDs += "," + thePersonID;
							PeopleCollection[thePersonID]['TankStatus'] = "FullEnough";
						}						
						// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth + theLoadingMessage.innerHTML ;
						addNameToTickerTape( PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth );


						// PeopleCollection[thePersonID] = thePerson;
						// AllPeopleArray.push(thePersonID);
						// AhnenArray = new Array(thePersonWikiID, thePersonID);						


						
						// AhnenArray[5] = AllPeopleArray[5]; // just testing ...
						// AhnenArray[7] = "No one in particular";
					}
			  	  }
				  // updateLoadingProgress(4);
				  // OK - NOW  - we have ALL the DIRECT Ancestors Data that we actually NEED (as well as the NUCLEAR FAMILY of the CENTRAL PERSON, just in case we need that too)
				  // NEXT STEP is to go WIDE from each DIRECT Ancestor - IF - extra info is needed
				  goWideAndLoadAncestorDataV2(BatchOfIDs);
					  
				} else {
					// alert("*" + BatchOfIDs + "*");
					if (BatchOfIDs == '0') {
						// means that we were passed NO ancestors to fill out - implying they are already FULL up and don't need retrieval - yay
						// CARRY ON to the NEXT PHASE PLEASE !
						goWideAndLoadAncestorDataV2(BatchOfIDs);
					} else {
						alert ("There is NO person data at all  - " + data[0].status + ":" + BatchOfIDs);
						tryAgainNewPersonID(data[0].status, WikiTree_UserName);
					}
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
	

}

var unusedListOfIDs = '';
var nextDepthListOfIDs = '';

var combinedKidsSibsIDs = '';
var combinedParentsSpousesIDs = '';

function goWideAndLoadAncestorDataV2(originalBatchOfIDs) {
	console.log("goWideAndLoadAncestorData VERSION 2 baby!! ...");
	var BatchOfIDs = originalBatchOfIDs;
	var extraInfo4WaitingMsg = '';
	var blobNum = 0;
	var blobDepth = 0;

	// global includeParentsInNextGen;				
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	
	if (howDeep == 0) {
		// not going deep at all - sticking to simple pedigree chart, perhaps in different type of display
		displayChartTree();
		return false;
	} else {
		if (currentDepth == 0){
			// BETTER add the Primary Person to this troupe!
			// console.log('originalBatchOfIDs' , originalBatchOfIDs);
			let tmpListOfOrigIDs = originalBatchOfIDs.split(',');
			let tmpListOfOrigFullNames = '';

			var thePerson = PeopleCollection[AhnenArray[1]];
			tmpListOfOrigIDs.unshift(AhnenArray[1]);

			for (var t = 0; t < tmpListOfOrigIDs.length; t++) {
				let thisFirstName = 'Private';
				let thisLastName = 'Private';
				if (PeopleCollection[tmpListOfOrigIDs[t]] && PeopleCollection[tmpListOfOrigIDs[t]].FirstName ) {
					thisFirstName = PeopleCollection[tmpListOfOrigIDs[t]].FirstName;
				}
				if (PeopleCollection[tmpListOfOrigIDs[t]] && PeopleCollection[tmpListOfOrigIDs[t]].LastNameAtBirth) {
					thisLastName = PeopleCollection[tmpListOfOrigIDs[t]].LastNameAtBirth;
				}
				tmpListOfOrigFullNames += thisFirstName + " " + thisLastName + " | " ;
				PeopleCollection[AhnenArray[t+1]].blobNum = t - 0 + 1;
				PeopleCollection[AhnenArray[t+1]].blobDepth = 0;
			}

			updateLoadingProgress(2);

			// console.log(tmpListOfOrigFullNames);

			var needToRemove0comma = false;
			if (BatchOfIDs == '0') {
				needToRemove0comma = true;
			}
				
			BatchOfIDs += "," + thePerson.Id;

			// if (thePerson.Father && thePerson.Father > 0) {
			// 	BatchOfIDs += "," + thePerson.Father;
			// }
			// if (thePerson.Mother && thePerson.Mother > 0) {
			// 	BatchOfIDs += "," + thePerson.Mother;
			// }
			// for (var key in thePerson.Siblings) {
			// 	BatchOfIDs += "," + key;
			// }
			// for (var key in thePerson.Spouses) {
			// 	BatchOfIDs += "," + key;
			// }
			// for (var key in thePerson.Children) {
			// 	BatchOfIDs += "," + key;
			// }
			if(needToRemove0comma == true) {
				BatchOfIDs = BatchOfIDs.replace("0,","");
			}

			combinedKidsSibsIDs = '';
			combinedParentsSpousesIDs = '';


			unusedListOfIDs = '';
			nextDepthListOfIDs = '';
		} else {
			// currentDepth > 0 - so - means we're potentially dealing with a LARGE group of extended family members to process
			// Let's set an artifical limit of 100 for now
			// let maxNumToProcess = 100;
			// extraInfo4WaitingMsg = 'Loading ' + numGenerations + ' generations of relatives @ depth : ' + currentDepth + "<BR>Processing ";

			// let tmpListOfOrigIDs = originalBatchOfIDs.split(',');
			// if (tmpListOfOrigIDs.length > maxNumToProcess + 2) {
			// 	// TOO many to process all at once - so - let's split it into a smaller bunch
			// 	let SplitPoint = tmpListOfOrigIDs[maxNumToProcess];
			// 	BatchOfIDs = originalBatchOfIDs.substring(0, originalBatchOfIDs.indexOf("," + SplitPoint + ",") );
			// 	unusedListOfIDs = originalBatchOfIDs.substring(originalBatchOfIDs.indexOf("," + SplitPoint + ",") );
			// 	extraInfo4WaitingMsg += maxNumToProcess + " of " + tmpListOfOrigIDs.length + " profiles ...<BR>&nbsp;";

			// } else {
			// 	BatchOfIDs = originalBatchOfIDs;
			// 	unusedListOfIDs = '';
			// 	extraInfo4WaitingMsg +=  tmpListOfOrigIDs.length + " profiles ...<BR>&nbsp;";
			// 	// nextDepthListOfIDs = ''; // DO NOT reset the NEXT DEPTH list ... there might have been some stored there from before

			// }
		}
		


	}
	// console.log("Go WIDE .. "  + howDeep + " degrees | currently @ " + currentDepth + " | extras " + alsoAddParentsOfNextGen + ":" + alsoAddSiblingsOfNextGen + ":" + alsoAddChildrenOfNextGen + ":" + alsoAddSpousesOfNextGen + " | loading " + BatchOfIDs);
	if (unusedListOfIDs > '') {
		// console.log(".. and also some UNUSED IDs : ", unusedListOfIDs);
	}

	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Widening out the Relatives Net ......</B><BR>" + extraInfo4WaitingMsg;
	// theLoadingMessage.innerHTML = " ... <BR>" + theLoadingMessage.innerHTML;
								 
	// alert("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log("includeParentsInNextGen = " + includeParentsInNextGen)			;
	// console.log("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log({ 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' });
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// data: { 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'format': 'json' },
		data: { 'action': 'getRelatives', 'appId': appID , 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, Gender, FirstName,  LastNameAtBirth, Mother, Father", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' },
		// data: { 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName,  LastNameAtBirth, LastNameCurrent, Gender, BirthDate, DeathDate,Father,Mother,BirthLocation, DeathLocation", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].items) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].items[0]  || !data[0].items[0].person  || !data[0].items[0].person.Id ) {
						// alert ("UNDEFINED  -> PRIVATE PROFILE");
						tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {

						// goForthAndLoadCentralPerson(WikiTree_UserName);
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].items[0].person.Name+ " " + data[0].items[0].person.FirstName+ " " + data[0].items[0].person.LastNameAtBirth );

					  // START FRESH for the NEXT BATCH of IDs	
					  var theNextBatchOfIDs = '0';
					  for (var itemNum = 0; itemNum < data[0].items.length; itemNum++) {
						// LOAD the PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
					  	 
						thePerson = data[0].items[itemNum].person;
						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;
						thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;


						if (PeopleCollection[thePersonID] && ( PeopleCollection[thePersonID]['TankStatus'] == "FullDone")) {
							// no need to add this person to the collection or the array - they are already there !

						} else if (PeopleCollection[thePersonID] && (PeopleCollection[thePersonID]['TankStatus'] == "Full"  )) {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";

						} else if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] != "Full" && PeopleCollection[thePersonID]['TankStatus'] != "FullEnough" && PeopleCollection[thePersonID]['TankStatus'] != "FullDone") {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";
						} else {
							// DO need to add this person to the Collection AND to the Array - not there at all apparently - or if so - not fully enough
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
							theNextBatchOfIDs += "," + thePersonID;							
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";
						}						
						// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth + theLoadingMessage.innerHTML ;
						addNameToTickerTape( thePersonName );


						// AhnenArray = new Array(thePersonWikiID, thePersonID);						
						var addAnother = false;

						// LOAD the PARENTS
						// console.log (thePerson.Father , alsoAddParentsOfNextGen , thePerson.Parents  );
						if (thePerson.Father && alsoAddParentsOfNextGen && thePerson.Parents && thePerson.Parents[thePerson.Father]) {
							addAnother = conditionallyAddPerson( thePerson.Father , thePerson.Parents[thePerson.Father] , PeopleCollection[thePersonID].blobNum, PeopleCollection[thePersonID].blobDepth - 0 + 1);
							if (addAnother) {
								// theNextBatchOfIDs += "," + thePerson.Father;
								theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, thePerson.Father);
							}
						}

						if (thePerson.Mother && alsoAddParentsOfNextGen && thePerson.Parents[thePerson.Mother]) {
							addAnother = conditionallyAddPerson( thePerson.Mother , thePerson.Parents[thePerson.Mother] , PeopleCollection[thePersonID].blobNum, PeopleCollection[thePersonID].blobDepth - 0 + 1);
							if (addAnother) {
								// theNextBatchOfIDs += "," + thePerson.Mother;
								theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, thePerson.Mother);
							}
						}
							

						// LOAD the SIBLINGS
						if (thePerson.Siblings && alsoAddSiblingsOfNextGen) {
							for (var key in thePerson.Siblings) {
								if (key && key > 0) {
									// key == ID # for a SIBLING
									if (thePerson.Siblings[key]) {
										addAnother = conditionallyAddPerson( key , thePerson.Siblings[key], PeopleCollection[thePersonID].blobNum, PeopleCollection[thePersonID].blobDepth - 0 + 1);
										if (addAnother) {
											theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, key);
										}
											
									}
									thePerson.Siblings[key]['SiblingType'] = calcSiblingType(thePerson, thePerson.Siblings[key]);
								}
							}
						}


						// LOAD the SPOUSES
						if (thePerson.Spouses && alsoAddSpousesOfNextGen) {
							for (var key in thePerson.Spouses) {
								if (key && key > 0) {
									// key == ID # for a SPOUSE
									if (thePerson.Spouses[key]) {
										addAnother = conditionallyAddPerson( key , thePerson.Spouses[key], PeopleCollection[thePersonID].blobNum, PeopleCollection[thePersonID].blobDepth - 0 + 1);
										if (addAnother) {
											theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, key);
										}
									}
								}
							}
						}

						// LOAD the CHILDREN
						if (thePerson.Children && alsoAddChildrenOfNextGen) {
							for (var key in thePerson.Children) {
								if (key && key > 0) {
									// key == ID # for a CHILD
									if (thePerson.Children[key]) {
										addAnother = conditionallyAddPerson( key , thePerson.Children[key], PeopleCollection[thePersonID].blobNum, PeopleCollection[thePersonID].blobDepth - 0 + 1);
										if (addAnother) {
											theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, key);
										}
									}
								}
							}
						}
						
					}
			  	  }
				  
				  // updateLoadingProgress(5, theNextBatchOfIDs);
				  // updateLoadingProgress(2);

				  if (currentDepth < howDeep || unusedListOfIDs > '')  {
				  	if (unusedListOfIDs > '') {
				  		// Do NOT increment the Current Depth

				  		// Store the NextBatchofIDs for another time
				  		nextDepthListOfIDs += "," + theNextBatchOfIDs;
				  		// and go back to the UNUSED ones (at the current depth) that we haven't processed yet
				  		goWideAndLoadAncestorDataV2(unusedListOfIDs) ;
				  	} else {
				  		// DO INDEED increase the depth because we don't have any unused IDs to process - we can move on
					  	currentDepth++;
					  	// BUT ... we do need to check if there was some stored temporarily in the NEXT DEPTH LIST  (in case this is the nth pass at current depth)
					  	if (nextDepthListOfIDs > '') {
					  		theNextBatchOfIDs = nextDepthListOfIDs + "," + theNextBatchOfIDs;
					  	}
					  	// Reset this temporary storage of IDs for the next depth
					  	nextDepthListOfIDs = '';
					  	// GO WIDE !!!
					  	goWideAndLoadAncestorDataV2(theNextBatchOfIDs) ;
				  	}



				  } else {
				  	console.log("---- DONE -- What do we do with this ? -----");
				  	console.log ("theNextBatchOfIDs",theNextBatchOfIDs);
					listOfWikiIDsToRemember = theNextBatchOfIDs;
					
				  	displayChartTree();	
				  }
					  
				} else {
					if (BatchOfIDs == '0') {
						// means that we were passed NO ancestors to fill out - implying they are already FULL up and don't need retrieval - yay
						// CARRY ON to the NEXT PHASE PLEASE !
						displayChartTree();	
					} else {
						alert ("There is NO person data at all  - " + data[0].status);
						tryAgainNewPersonID(data[0].status, WikiTree_UserName);
					}
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
	

}

function goWideAndLoadAncestorData(originalBatchOfIDs) {
	console.log("goWideAndLoadAncestorData ...");
	var BatchOfIDs = originalBatchOfIDs;
	var extraInfo4WaitingMsg = '';

	// global includeParentsInNextGen;				
	var API_URL = 'https://api.wikitree.com/api.php'; 	// declared in globalVars.php
	// wikitree.init({}); 									// already run in $(document).ready(function() )
	
	if (howDeep == 0) {
		// not going deep at all - sticking to simple pedigree chart, perhaps in different type of display
		displayChartTree();
		return false;
	} else {
		if (currentDepth == 0){
			// BETTER add the Nuclear family to this troupe!
			console.log('originalBatchOfIDs' , originalBatchOfIDs);
			let tmpListOfOrigIDs = originalBatchOfIDs.split(',');
			let tmpListOfOrigFullNames = '';
			for (var t = 0; t < tmpListOfOrigIDs.length; t++) {
				tmpListOfOrigFullNames += PeopleCollection[tmpListOfOrigIDs[t]].FirstName + " " + PeopleCollection[tmpListOfOrigIDs[t]].LastNameAtBirth + " | " ;
			}
			updateLoadingProgress(2);

			console.log(tmpListOfOrigFullNames);

			var thePerson = PeopleCollection[AhnenArray[1]];
			var needToRemove0comma = false;
			if (BatchOfIDs == '0') {
				needToRemove0comma = true;
			}

			if (thePerson.Father && thePerson.Father > 0) {
				BatchOfIDs += "," + thePerson.Father;
			}
			if (thePerson.Mother && thePerson.Mother > 0) {
				BatchOfIDs += "," + thePerson.Mother;
			}
			for (var key in thePerson.Siblings) {
				BatchOfIDs += "," + key;
			}
			for (var key in thePerson.Spouses) {
				BatchOfIDs += "," + key;
			}
			for (var key in thePerson.Children) {
				BatchOfIDs += "," + key;
			}
			if(needToRemove0comma == true) {
				BatchOfIDs = BatchOfIDs.replace("0,","");
			}

			unusedListOfIDs = '';
			nextDepthListOfIDs = '';
		} else {
			// currentDepth > 0 - so - means we're potentially dealing with a LARGE group of extended family members to process
			// Let's set an artifical limit of 100 for now
			let maxNumToProcess = 100;
			extraInfo4WaitingMsg = 'Loading ' + numGenerations + ' generations of relatives @ depth : ' + currentDepth + "<BR>Processing ";

			let tmpListOfOrigIDs = originalBatchOfIDs.split(',');
			if (tmpListOfOrigIDs.length > maxNumToProcess + 2) {
				// TOO many to process all at once - so - let's split it into a smaller bunch
				let SplitPoint = tmpListOfOrigIDs[maxNumToProcess];
				BatchOfIDs = originalBatchOfIDs.substring(0, originalBatchOfIDs.indexOf("," + SplitPoint + ",") );
				unusedListOfIDs = originalBatchOfIDs.substring(originalBatchOfIDs.indexOf("," + SplitPoint + ",") );
				extraInfo4WaitingMsg += maxNumToProcess + " of " + tmpListOfOrigIDs.length + " profiles ...<BR>&nbsp;";

			} else {
				BatchOfIDs = originalBatchOfIDs;
				unusedListOfIDs = '';
				extraInfo4WaitingMsg +=  tmpListOfOrigIDs.length + " profiles ...<BR>&nbsp;";
				// nextDepthListOfIDs = ''; // DO NOT reset the NEXT DEPTH list ... there might have been some stored there from before

			}
		}
		


	}
	console.log("Go WIDE .. "  + howDeep + " degrees | currently @ " + currentDepth + " | extras " + alsoAddParentsOfNextGen + ":" + alsoAddSiblingsOfNextGen + ":" + alsoAddChildrenOfNextGen + ":" + alsoAddSpousesOfNextGen + " | loading " + BatchOfIDs);
	if (unusedListOfIDs > '') {
		console.log(".. and also some UNUSED IDs : ", unusedListOfIDs);
	}

	var theLoadingHeader = document.getElementById('LoadingHeader');
	var theLoadingMessage = document.getElementById('LoadingMessage');
	theLoadingHeader.innerHTML = "<B>Widening out the Relatives Net ......</B><BR>" + extraInfo4WaitingMsg;
	// theLoadingMessage.innerHTML = " ... <BR>" + theLoadingMessage.innerHTML;
								 
	// alert("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log("includeParentsInNextGen = " + includeParentsInNextGen)			;
	// console.log("includeSiblingsInNextGen = " + includeSiblingsInNextGen)			;
	// console.log({ 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' });
	var request = $.ajax({
		url: API_URL,
		crossDomain: true,
		xhrFields: { withCredentials: true },
		type: 'POST',
		dataType: 'json',
		
		// data: { 'action': 'getRelatives', 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName, MiddleName,  LastNameAtBirth, LastNameCurrent, Nicknames, LastNameOther, RealName, Prefix, Suffix, BirthLocation, DeathLocation, Gender, BirthDate, DeathDate,Father,Mother, Privacy, DataStatus", 'format': 'json' },
		data: { 'action': 'getRelatives', 'appId': appID , 'keys': BatchOfIDs, 'fields': "Id, Name, IsLiving, FirstName,  LastNameAtBirth, LastNameCurrent, Gender, BirthDate, DeathDate,Father,Mother,BirthLocation, DeathLocation", 'getParents':alsoAddParentsOfNextGen,'getSiblings':alsoAddSiblingsOfNextGen,'getChildren':alsoAddChildrenOfNextGen,'getSpouses':alsoAddSpousesOfNextGen, 'format': 'json' },
		

		// On successful POST return, check our data. Note from that data whether the login itself was
		// successful (setting session cookies if so). Call the user callback function when done.
		success: function(data) { 
			// alert("Success - in ready function!");						 
			var theJason = JSON.stringify(data);
			var successfulSessVar = '';
			if (data[0]) {
				// alert ("There is data");
				if (data[0].items) {
					// alert ("There is person data - "+ data[0].status + ": " + data[0].person.Name+ " " + data[0].person.Id+ " " + data[0].person.FirstName+ " " + data[0].person.LastNameAtBirth + " " + data[0].person.BirthDate + " " + data[0].person.Father + " " + data[0].person.Mother);
					if ( !data[0].items[0]  || !data[0].items[0].person  || !data[0].items[0].person.Id ) {
						// alert ("UNDEFINED  -> PRIVATE PROFILE");
						tryAgainNewPersonID("undefined", WikiTree_UserName);
					} else {

						// goForthAndLoadCentralPerson(WikiTree_UserName);
						// alert ("OK - here I am - ready to PROCESS the HECK out of this profile of " + data[0].items[0].person.Name+ " " + data[0].items[0].person.FirstName+ " " + data[0].items[0].person.LastNameAtBirth );

					  // START FRESH for the NEXT BATCH of IDs	
					  var theNextBatchOfIDs = '0';
					  for (var itemNum = 0; itemNum < data[0].items.length; itemNum++) {
						// LOAD the PERSON's DATA into the PEOPLE COLLECTION and the ALL PEOPLE ARRAY
					  	 
						thePerson = data[0].items[itemNum].person;
						thePersonID = thePerson.Id;
						thePersonWikiID = thePerson.Name;
						thePersonName = thePerson.FirstName + " " + thePerson.LastNameAtBirth;


						if (PeopleCollection[thePersonID] && ( PeopleCollection[thePersonID]['TankStatus'] == "FullDone")) {
							// no need to add this person to the collection or the array - they are already there !

						} else if (PeopleCollection[thePersonID] && (PeopleCollection[thePersonID]['TankStatus'] == "Full"  )) {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";

						} else if (PeopleCollection[thePersonID] && PeopleCollection[thePersonID]['TankStatus'] != "Full" && PeopleCollection[thePersonID]['TankStatus'] != "FullEnough" && PeopleCollection[thePersonID]['TankStatus'] != "FullDone") {
							// no need to add this person to the array - they are already there !
							// but we DO need to update their info in the collection
							updatePersonInCollection(thePerson);
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";
						} else {
							// DO need to add this person to the Collection AND to the Array - not there at all apparently - or if so - not fully enough
							PeopleCollection[thePersonID] = thePerson;
							AllPeopleArray.push(thePersonID);
							theNextBatchOfIDs += "," + thePersonID;							
							PeopleCollection[thePersonID]['TankStatus'] = "FullDone";
						}						
						// theLoadingMessage.innerHTML = " ... " + PeopleCollection[thePersonID].FirstName + " " + PeopleCollection[thePersonID].LastNameAtBirth + theLoadingMessage.innerHTML ;
						addNameToTickerTape( thePersonName );


						// AhnenArray = new Array(thePersonWikiID, thePersonID);						
						var addAnother = false;

						// LOAD the PARENTS
						// console.log (thePerson.Father , alsoAddParentsOfNextGen , thePerson.Parents  );
						if (thePerson.Father && alsoAddParentsOfNextGen && thePerson.Parents && thePerson.Parents[thePerson.Father]) {
							addAnother = conditionallyAddPerson( thePerson.Father , thePerson.Parents[thePerson.Father] );
							if (addAnother) {
								// theNextBatchOfIDs += "," + thePerson.Father;
								theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, thePerson.Father);
							}
						}

						if (thePerson.Mother && alsoAddParentsOfNextGen && thePerson.Parents[thePerson.Mother]) {
							addAnother = conditionallyAddPerson( thePerson.Mother , thePerson.Parents[thePerson.Mother] );
							if (addAnother) {
								// theNextBatchOfIDs += "," + thePerson.Mother;
								theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, thePerson.Mother);
							}
						}
							

						// LOAD the SIBLINGS
						if (thePerson.Siblings && alsoAddSiblingsOfNextGen) {
							for (var key in thePerson.Siblings) {
								if (key && key > 0) {
									// key == ID # for a SIBLING
									if (thePerson.Siblings[key]) {
										addAnother = conditionallyAddPerson( key , thePerson.Siblings[key]);
										if (addAnother) {
											theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, key);
										}
											
									}
									thePerson.Siblings[key]['SiblingType'] = calcSiblingType(thePerson, thePerson.Siblings[key]);
								}
							}
						}


						// LOAD the SPOUSES
						if (thePerson.Spouses && alsoAddSpousesOfNextGen) {
							for (var key in thePerson.Spouses) {
								if (key && key > 0) {
									// key == ID # for a SPOUSE
									if (thePerson.Spouses[key]) {
										addAnother = conditionallyAddPerson( key , thePerson.Spouses[key]);
										if (addAnother) {
											theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, key);
										}
									}
								}
							}
						}

						// LOAD the CHILDREN
						if (thePerson.Children && alsoAddChildrenOfNextGen) {
							for (var key in thePerson.Children) {
								if (key && key > 0) {
									// key == ID # for a CHILD
									if (thePerson.Children[key]) {
										addAnother = conditionallyAddPerson( key , thePerson.Children[key]);
										if (addAnother) {
											theNextBatchOfIDs = addToNextBatchIfUnique(theNextBatchOfIDs, key);
										}
									}
								}
							}
						}
						
					}
			  	  }
				  
				  // updateLoadingProgress(5, theNextBatchOfIDs);
				  // updateLoadingProgress(2);

				  if (currentDepth < howDeep || unusedListOfIDs > '')  {
				  	if (unusedListOfIDs > '') {
				  		// Do NOT increment the Current Depth

				  		// Store the NextBatchofIDs for another time
				  		nextDepthListOfIDs += "," + theNextBatchOfIDs;
				  		// and go back to the UNUSED ones (at the current depth) that we haven't processed yet
				  		goWideAndLoadAncestorData(unusedListOfIDs) ;
				  	} else {
				  		// DO INDEED increase the depth because we don't have any unused IDs to process - we can move on
					  	currentDepth++;
					  	// BUT ... we do need to check if there was some stored temporarily in the NEXT DEPTH LIST  (in case this is the nth pass at current depth)
					  	if (nextDepthListOfIDs > '') {
					  		theNextBatchOfIDs = nextDepthListOfIDs + "," + theNextBatchOfIDs;
					  	}
					  	// Reset this temporary storage of IDs for the next depth
					  	nextDepthListOfIDs = '';
					  	// GO WIDE !!!
					  	goWideAndLoadAncestorData(theNextBatchOfIDs) ;
				  	}



				  } else {
				  	console.log("---- DONE -- What do we do with this ? -----");
				  	console.log ("theNextBatchOfIDs",theNextBatchOfIDs);
					listOfWikiIDsToRemember = theNextBatchOfIDs;
					
				  	displayChartTree();	
				  }
					  
				} else {
					if (BatchOfIDs == '0') {
						// means that we were passed NO ancestors to fill out - implying they are already FULL up and don't need retrieval - yay
						// CARRY ON to the NEXT PHASE PLEASE !
						displayChartTree();	
					} else {
						alert ("There is NO person data at all  - " + data[0].status);
						tryAgainNewPersonID(data[0].status, WikiTree_UserName);
					}
				}
					
			} else {
				alert ("There is no data called PERSON");
			}

			// setCookie('getStatus' , data[0].status , 1/100);
			// successfulSessVar = setSessionVar('getStatus' , data[0].status );
			return false;
			
		}, 

		// On failed POST/server error, act like a failed login.
		error: function(xhr, status) { 
			alert('OOPS - something unexpected happened! - ' + status);
		}
	});  // end var request";
	

}